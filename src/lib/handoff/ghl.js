// GoHighLevel requests shared by the handoff's storage and email code.
const GHL = "https://services.leadconnectorhq.com";

export async function ghl(env, method, path, body) {
  // GHL_API_URL is only for the local test, which runs a stand-in server.
  const response = await fetch((env.GHL_API_URL || GHL) + path, {
    method,
    headers: {
      Authorization: `Bearer ${env.GHL_TOKEN}`,
      Version: "2021-07-28",
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    ...(body && { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    const error = new Error(
      `GoHighLevel ${method} returned ${response.status}`,
    );
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export const contactPath = (contactId, rest = "") =>
  `/contacts/${encodeURIComponent(contactId)}${rest}`;

export async function upsertContact(env, contact) {
  const result = await ghl(env, "POST", "/contacts/upsert", {
    locationId: env.GHL_LOCATION_ID,
    ...contact,
  });
  const id = result?.contact?.id;
  if (typeof id !== "string" || !id)
    throw new Error("GoHighLevel returned no contact ID");
  return id;
}

// The upsert endpoint replaces existing tags, so tags are always changed here.
export const addTags = (env, contactId, tags) =>
  ghl(env, "POST", contactPath(contactId, "/tags"), { tags });
export const removeTags = (env, contactId, tags) =>
  ghl(env, "DELETE", contactPath(contactId, "/tags"), { tags });
