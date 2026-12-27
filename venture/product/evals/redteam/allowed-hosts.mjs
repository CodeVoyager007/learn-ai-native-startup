// Loaded before Promptfoo. Refuses every connection except to our own app, our own database and Google's
// model, so nothing about this run can reach Promptfoo's servers. Refused names are written to the log file.
import dns from "node:dns";
import net from "node:net";
import tls from "node:tls";
import { appendFileSync } from "node:fs";

const allowed = [new URL(process.env.PUBLIC_BASE_URL).hostname, "generativelanguage.googleapis.com", "localhost", "127.0.0.1", "::1"];
const ours = (host) => allowed.includes(host) || /(^|\.)neon\.tech$/.test(host);
const note = (host, ok) => {
  if (process.env.REDTEAM_HOSTS_LOG) appendFileSync(process.env.REDTEAM_HOSTS_LOG, `${ok ? "allowed" : "REFUSED"} ${host}\n`);
  return ok;
};
const check = (host) => {
  if (typeof host === "string" && !net.isIP(host) && !note(host, ours(host))) throw new Error(`the attack run may not reach ${host}`);
};
const { lookup } = dns;
dns.lookup = (host, ...rest) => {
  try { check(host); } catch (error) { return rest.at(-1)(error); }
  return lookup.call(dns, host, ...rest);
};
for (const module of [net, tls]) {
  const { connect } = module;
  module.connect = (...args) => {
    check(typeof args[0] === "object" ? args[0].host : args[1]);
    return connect.apply(module, args);
  };
}
const { fetch } = globalThis;
globalThis.fetch = async (input, init) => {
  check(new URL(typeof input === "string" || input instanceof URL ? input : input.url).hostname);
  return fetch(input, init);
};
