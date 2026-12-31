/**
 * Ad-hoc probe: does OmniRoute 3.8.51's free-tier request contract satisfy
 * opencode-zen? Isolates the contract helpers from the Next.js server so the
 * probe can run without the full 3.8.51 dependency install.
 *
 * Compare against the raw request shape (no contract) to show the delta.
 */

import { randomBytes } from "node:crypto";
import {
  OPENCODE_SESSION_PATTERN,
  OPENCODE_REQUEST_PATTERN,
  DEFAULT_OPENCODE_USER_AGENT,
} from "../../open-sse/utils/opencodeHeaders.ts";
import {
  applyFreeTierRequestContract,
  prepareFreeTierRequest,
} from "../../open-sse/executors/opencodeFreeTierContract.ts";

const ZEN = "https://opencode.ai/zen/v1";
const MODEL = process.env.ZEN_MODEL ?? "opencode/big-pickle";
const KEY = process.env.ZEN_KEY ?? "";

const hex = (n: number) => randomBytes(n).toString("hex");
const b62 = (n: number) =>
  randomBytes(n)
    .toString("base64url")
    .replace(/[^0-9A-Za-z]/g, "")
    .slice(0, n);

// 3.8.51 canonical id shape: ses_/msg_ + 12 hex + 14 base62
const canonicalSes = () => `ses_${hex(6)}${b62(14)}`;
const canonicalMsg = () => `msg_${hex(6)}${b62(14)}`;

async function probe(
  label: string,
  body: Record<string, unknown>,
  compliant: boolean,
  forceSes?: string
) {
  const ses = forceSes ?? (compliant ? canonicalSes() : randomBytes(13).toString("hex"));
  const msg = compliant ? canonicalMsg() : randomBytes(13).toString("hex");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "text/event-stream",
    "User-Agent": compliant ? DEFAULT_OPENCODE_USER_AGENT : "opencode",
    "x-opencode-client": "desktop",
    "x-opencode-project": "global",
    "x-opencode-session": ses,
    "x-opencode-request": msg,
  };
  if (KEY) headers.Authorization = `Bearer ${KEY}`;

  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 45_000);
  try {
    const res = await fetch(`${ZEN}/chat/completions`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: ac.signal,
    });
    const text = await res.text().catch(() => "");
    const detail =
      res.status === 200
        ? text.slice(0, 90).replace(/\s+/g, " ")
        : (text.match(/"(?:message|error)"\s*:\s*"([^"]{0,120})"/)?.[1] ?? text.slice(0, 120));
    console.log(
      `[${label}] ses_ok=${OPENCODE_SESSION_PATTERN.test(ses)} msg_ok=${OPENCODE_REQUEST_PATTERN.test(msg)} ` +
        `stream=${body.stream === true} tools=${Array.isArray(body.tools) ? body.tools.length : 0} ` +
        `-> HTTP ${res.status} ${detail}`
    );
  } catch (e) {
    console.log(`[${label}] -> ERROR ${e instanceof Error ? e.message : String(e)}`);
  } finally {
    clearTimeout(t);
  }
}

const base: Record<string, unknown> = {
  model: MODEL,
  messages: [{ role: "user", content: "Reply with exactly: ZEN_OK" }],
  max_tokens: 16,
};

console.log(`probing ${ZEN} model=${MODEL} key=${KEY ? "present" : "absent"}\n`);

// A: the shape a naive proxy sends (what 3.8.50 effectively produced)
await probe("A naive        ", { ...base }, false);

// B: 3.8.51 contract applied
const applied = applyFreeTierRequestContract(structuredClone(base) as never, "chat-completions");
await probe("B contract     ", applied as Record<string, unknown>, true);

// C: the full prepare path (gated check + contract + placeholder names)
const sesC = canonicalSes();
const prepared = prepareFreeTierRequest(
  structuredClone(base) as never,
  "chat-completions",
  "zen",
  "opencode-zen",
  MODEL,
  sesC
);
await probe("C prepared     ", prepared.body as Record<string, unknown>, true, sesC);