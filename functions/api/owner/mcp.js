import { createOwnerServer } from "../../../src/lib/handoff/owner-server.js";
import { isConfigured } from "../../../src/lib/handoff/store.js";
import { serveMcp } from "../../../src/lib/handoff/tools.js";

const error = (message, status, headers) =>
  Response.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store", ...headers } },
  );

// Comparing digests leaks nothing useful through timing.
async function digest(value) {
  const bytes = new TextEncoder().encode(value);
  return String(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
}

export async function onRequest({ request, env }) {
  if (!isConfigured(env)) return error("Not configured", 503);
  const [, token = ""] =
    (request.headers.get("Authorization") || "").match(/^Bearer\s+(\S+)$/i) ??
    [];
  if ((await digest(token)) !== (await digest(env.OWNER_MCP_TOKEN)))
    return error("Unauthorized", 401, { "WWW-Authenticate": "Bearer" });
  return serveMcp(request, () => createOwnerServer(env));
}
