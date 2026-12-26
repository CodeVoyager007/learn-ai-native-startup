/**
 * Two protocol extensions beside the tools: Tasks (a job with a handle) and Events (what happened since).
 * Apps without them use get_job_status, which reads the same status. Each request is checked like a tool call.
 */
import { MissingRequiredClientCapabilityError, ProtocolError, ProtocolErrorCode, type CallToolResult, type McpServer, type ServerContext } from "@modelcontextprotocol/server";
import { z } from "zod";
import { matterIdOf } from "../expiry-run/case-file.ts";
import { jobStatusOf, type JobStatus } from "../expiry-run/job-status.ts";
import type { DeliveredEvent, EventPosition } from "../expiry-run/run-store.ts";
import { requireExpiryRuntime } from "../expiry-run/runtime.ts";
import { parseRunId } from "../expiry-run/workflow-id.ts";
import { resultOf, type ToolCall } from "../tools/shared.ts";
import { capabilitiesOf } from "./confirm.ts";

const TASKS = "io.modelcontextprotocol/tasks";
const EVENTS = "io.modelcontextprotocol/events";
export const EXTENSIONS = { [TASKS]: {}, [EVENTS]: {} };

/** A run waits for a person for days, so asking more often than this tells nobody anything. */
const POLL_MS = 30_000;
const EVENT_POLL_MS = 60_000;
const EVENTS_AT_ONCE = 50;
const FORBIDDEN = -32024;
const NOT_FOUND = -32023;

export const knowsTasks = (ctx: ServerContext) => capabilitiesOf(ctx).extensions?.[TASKS] !== undefined;

function taskOf({ jobId, state, message, startedAt, updatedAt }: JobStatus) {
  const status = state === "failed" ? "failed" : state === "finished" || state === "stopped" ? "completed" : "working";
  return { taskId: jobId, status, statusMessage: message, createdAt: startedAt, lastUpdatedAt: updatedAt, ttlMs: null, pollIntervalMs: POLL_MS };
}

/** The answer to the call that started the job: its handle, for an app that knows Tasks. */
export const asTask = (job: JobStatus, answer: CallToolResult): CallToolResult => ({ ...answer, ...taskOf(job), status: "working", resultType: "task" }) as CallToolResult;

const EVENT_LIST = [
  { name: "returns.waiting_for_you", type: "drafts.prepared", title: "Returns are waiting for you", say: (month: string) => `Return drafts from the ${month} expiry run are waiting for you.` },
  { name: "run.finished", type: "run.ended", title: "The monthly expiry run ended", say: (month: string) => `The ${month} expiry run has ended. Ask for its status to see the result.` },
] as const satisfies readonly { name: string; type: DeliveredEvent["type"]; title: string; say(month: string): string }[];

const cursorOf = ({ at, eventId }: EventPosition) => `${at}.${eventId}`;
function positionOf(cursor: string): EventPosition {
  const parts = /^(\d{1,15})\.([\w:-]{0,300})$/.exec(cursor);
  if (parts === null) throw new ProtocolError(ProtocolErrorCode.InvalidParams, "That cursor is not one of ours. Poll with a null cursor to start from now.");
  return { at: Number(parts[1]), eventId: parts[2] };
}

const Any = z.looseObject({});
type Logged = <T>(call: ToolCall, what: string, run: () => Promise<{ outcome: "ok"; value: T }>) => Promise<T>;

export function addLongWork(server: McpServer, call: ToolCall, logged: Logged): void {
  const { env, core, tenant } = call;
  // The same row of the role table as get_job_status and the return drafts themselves.
  const maySee = () => core.door.may(tenant, "review_return_draft");
  const on = (method: string, params: z.ZodObject, run: (given: never, ctx: ServerContext) => Promise<Record<string, unknown>>) =>
    server.server.setRequestHandler(method, { params, result: Any }, (given, ctx) =>
      logged(call, method, async () => ({ outcome: "ok", value: await run(given as never, ctx as ServerContext) })));

  on("tasks/get", z.object({ taskId: z.string().max(200) }), async ({ taskId }: { taskId: string }, ctx) => {
    if (!knowsTasks(ctx)) throw new MissingRequiredClientCapabilityError({ requiredCapabilities: { extensions: { [TASKS]: {} } } });
    const job = (await maySee()) ? await jobStatusOf(env, await requireExpiryRuntime(env), tenant, taskId) : null;
    if (job === null) throw new ProtocolError(ProtocolErrorCode.InvalidParams, "Failed to retrieve task: Task not found");
    const task = taskOf(job);
    return {
      resultType: "complete", ...task,
      ...(task.status === "completed" ? { result: { ...resultOf({ ok: true, summary: job.message, data: job }), ...(job.state === "stopped" ? { isError: true } : {}) } } : {}),
      ...(task.status === "failed" ? { error: { code: ProtocolErrorCode.InternalError, message: job.message } } : {}),
    };
  });

  on("events/list", z.object({}), async () => ({
    resultType: "complete",
    events: EVENT_LIST.map(({ name, title }) => ({
      name, title, delivery: ["poll"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      payloadSchema: { type: "object", properties: { jobId: { type: "string" }, summary: { type: "string" } }, required: ["jobId", "summary"] },
    })),
  }));

  const Poll = z.object({
    name: z.string().max(100), arguments: z.strictObject({}).optional(), cursor: z.string().max(400).nullable().optional(),
    maxAgeMs: z.number().min(0).optional(), maxEvents: z.int().min(1).optional(),
  });
  on("events/poll", Poll, async ({ name, cursor, maxAgeMs, maxEvents }: z.output<typeof Poll>) => {
    const kind = EVENT_LIST.find((e) => e.name === name);
    if (kind === undefined) throw new ProtocolError(NOT_FOUND, "There is no such event.");
    if (!(await maySee())) throw new ProtocolError(FORBIDDEN, "Your role in this shop does not allow that. Ask the owner.");
    const now = core.now();
    const answer = (events: object[], next: string, truncated = false, hasMore = false) => ({ resultType: "complete", events, cursor: next, truncated, hasMore, nextPollMs: EVENT_POLL_MS });
    if (cursor == null) return answer([], cursorOf({ at: now, eventId: "" }));

    const { store } = await requireExpiryRuntime(env);
    const limit = Math.min(maxEvents ?? EVENTS_AT_ONCE, EVENTS_AT_ONCE);
    const found = await store.listDelivered(tenant.companyId, [kind.type], positionOf(cursor), limit + 1);
    const page = found.slice(0, limit);
    const oldest = maxAgeMs === undefined ? 0 : now - maxAgeMs;
    const mine = page.filter((e) => kind.type !== "drafts.prepared" || e.eventId === `${matterIdOf(e.runId, tenant.shopId)}:prepared`);
    const recent = mine.filter((e) => e.at >= oldest);
    return answer(
      recent.map((e) => ({
        eventId: e.eventId, name, timestamp: new Date(e.at).toISOString(), cursor: cursorOf(e),
        data: { jobId: e.runId, summary: kind.say(parseRunId(e.runId).period) },
      })),
      page.length === 0 ? cursor : cursorOf(page[page.length - 1]),
      recent.length < mine.length,
      found.length > limit,
    );
  });
}
