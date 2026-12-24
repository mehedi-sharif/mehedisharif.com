// Small helpers shared by the public MCP server and Mehedi's private one.
import { createMcpHandler } from "@modelcontextprotocol/server";

export const reply = (data) => ({
  content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
});

export const failure = (text) => ({
  isError: true,
  content: [{ type: "text", text }],
});

// Hides internal errors from agents and logs them instead.
export const safely = (message, run) => async (input) => {
  try {
    return await run(input);
  } catch (error) {
    console.error({ step: "tool", error: String(error) });
    return failure(message);
  }
};

export const iso = (ms) => new Date(ms).toISOString();

// Each request gets its own server, so nothing is shared between clients.
export const serveMcp = (request, createServer) =>
  createMcpHandler(createServer, {
    maxRequestBodySize: 200_000,
    onerror: (error) => console.error({ step: "mcp", error: String(error) }),
  }).fetch(request);
