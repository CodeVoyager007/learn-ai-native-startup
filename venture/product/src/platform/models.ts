/**
 * Which model may see what. The founder's policy: a shop's data goes only to Google's paid plan, personal data to no
 * model at all, and when the allowed model is down we wait and tell the shop. There is no second choice on purpose.
 */
import { PAID_PLAN } from "../usage.ts";
import { WORKERS, type Activity, type DataClass, type WorkerId } from "./workers.ts";

export type ModelEntry = {
  provider: "google";
  model: string;
  /** The same model has other data terms on each plan. */
  plan: "free" | "paid";
  activities: readonly Activity[];
  dataClasses: readonly DataClass[];
  /** The largest answer we ask for or accept a price on is set by the provider; this is our own cap on one message in. */
  maxCharsIn: number;
};

export const GEMINI_MODEL = "gemini-3.5-flash-lite";
const gemini = { provider: "google", model: GEMINI_MODEL, activities: ["chat", "read_photo"], maxCharsIn: 2_000 } as const;

/** Prices are in usage.ts, beside the sum that uses them. */
export const MODELS: readonly ModelEntry[] = [
  // A bill photo is shop data even if a person's name or number is printed on it: the founder's one exception,
  // written in the permission message. Personal data in text is taken out first (context.ts).
  { ...gemini, plan: "paid", dataClasses: ["public", "made_up", "shop"] },
  // On the free plan people at Google may read what is sent, so no real shop's data goes there.
  { ...gemini, plan: "free", dataClasses: ["public", "made_up"] },
];

export const PLAN_NOW: ModelEntry["plan"] = PAID_PLAN ? "paid" : "free";

/** Null means: send nothing, and tell the person. */
export function routeModel(ask: { worker: WorkerId; activity: Activity; dataClass: DataClass; plan?: ModelEntry["plan"] }): ModelEntry | null {
  const { worker, activity, dataClass, plan = PLAN_NOW } = ask;
  const contract = WORKERS[worker];
  if (!contract.activities.includes(activity) || !contract.dataClasses.includes(dataClass)) return null;
  return MODELS.find((m) => m.plan === plan && m.activities.includes(activity) && m.dataClasses.includes(dataClass)) ?? null;
}
