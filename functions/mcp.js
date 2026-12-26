import { createPublicServer } from "../src/lib/handoff/public-server.js";
import { serveMcp } from "../src/lib/handoff/tools.js";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "*",
  "Access-Control-Max-Age": "86400",
};

export async function onRequest(context) {
  const { request } = context;
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers: CORS });
  // Someone opened the address in a browser: show them the prompt instead.
  if (
    request.method === "GET" &&
    (request.headers.get("Accept") || "").includes("text/html")
  )
    return Response.redirect(new URL("/agent/", request.url), 302);

  const served = await serveMcp(request, () =>
    createPublicServer({
      request,
      env: context.env,
      waitUntil: (promise) => context.waitUntil(promise),
    }),
  );
  const response = new Response(served.body, served);
  for (const [name, value] of Object.entries(CORS))
    response.headers.set(name, value);
  return response;
}
