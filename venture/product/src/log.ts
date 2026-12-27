/**
 * What may be written to the logs, which Cloudflare keeps for some days. An error's own words
 * can hold a phone number, a batch or a link, so only its kind, code or a service's status is written.
 */
const SERVICE_STATUS = /^(Meta|the photo reader) answered \d{3}$/;
const CODE = /^[A-Z0-9_]{1,40}$/;

export function problemOf(error: unknown): string {
  if (!(error instanceof Error)) return "unknown error";
  const { code } = error as { code?: unknown };
  return [
    /^\w{1,60}$/.test(error.name) ? error.name : "Error",
    ...(typeof code === "string" && CODE.test(code) ? [code] : []),
    ...(SERVICE_STATUS.test(error.message) ? [error.message] : []),
  ].join(", ");
}

/** Better Auth's own log lines, without the values it adds (emails, whole errors). */
export function signInLog(level: "debug" | "info" | "warn" | "error", message: string, ...details: unknown[]): void {
  const problem = details.find((detail) => detail instanceof Error);
  const text = message.replace(/\S+@\S+/g, "[email]").slice(0, 200);
  console[level]("sign-in:", text, ...(problem === undefined ? [] : [problemOf(problem)]));
}
