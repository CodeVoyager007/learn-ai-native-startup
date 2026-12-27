/** The first checks on every call, before any of it is read: only https, and never more than we need. */

const KB = 1024;
/** Meta says one delivery can be up to 3 MB. Everything else we accept is small. */
const LIMITS: Record<string, number> = { "/channels/whatsapp": 3 * KB * KB };
const DEFAULT_LIMIT = 256 * KB;
const YEAR_SECONDS = 31_536_000;

/** Reads the body only as far as the limit. Null when there is more. */
async function readUpTo(request: Request, limit: number): Promise<Uint8Array<ArrayBuffer> | null> {
  if (Number(request.headers.get("content-length") ?? 0) > limit) return null;
  const parts: Uint8Array[] = [];
  let size = 0;
  const reader = request.body!.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    parts.push(value);
  }
  const whole = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    whole.set(part, at);
    at += part.byteLength;
  }
  return whole;
}

export async function guarded(request: Request, next: (request: Request) => Promise<Response>): Promise<Response> {
  const url = new URL(request.url);
  if (url.protocol === "http:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
    if (request.method !== "GET" && request.method !== "HEAD") return Response.json({ error: "Use https." }, { status: 403 });
    url.protocol = "https:";
    return new Response(null, { status: 308, headers: { location: url.toString() } });
  }

  let checked = request;
  if (request.body !== null) {
    const body = await readUpTo(request, LIMITS[url.pathname] ?? DEFAULT_LIMIT);
    if (body === null) return Response.json({ error: "That is too large." }, { status: 413 });
    checked = new Request(request, { body });
  }
  const answer = await next(checked);
  const response = new Response(answer.body, answer);
  // The browser then never tries http here again.
  response.headers.set("strict-transport-security", `max-age=${YEAR_SECONDS}`);
  return response;
}
