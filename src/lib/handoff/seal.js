// Encrypts and signs small records with a key made from OWNER_MCP_TOKEN.
// Anyone can add a note to a contact through the contact form, so a note only
// counts as part of a handoff if it opens with this key.
const encoder = new TextEncoder();

export const hasKey = (env) => (env.OWNER_MCP_TOKEN || "").length >= 32;

async function key(env) {
  const bytes = encoder.encode(`agent-handoff:${env.OWNER_MCP_TOKEN}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return crypto.subtle.importKey("raw", digest, "AES-GCM", false, [
    "encrypt",
    "decrypt",
  ]);
}

function toBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 8192)
    binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(binary)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}
const fromBase64Url = (text) =>
  Uint8Array.from(
    atob(text.replaceAll("-", "+").replaceAll("_", "/")),
    (char) => char.charCodeAt(0),
  );

// The purpose is part of the seal, so a request code can't be used as a
// confirmation link.
const algorithm = (iv, purpose) => ({
  name: "AES-GCM",
  iv,
  additionalData: encoder.encode(purpose),
});

export async function seal(env, purpose, value) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    algorithm(iv, purpose),
    await key(env),
    encoder.encode(JSON.stringify(value)),
  );
  const bytes = new Uint8Array(iv.length + sealed.byteLength);
  bytes.set(iv);
  bytes.set(new Uint8Array(sealed), iv.length);
  return toBase64Url(bytes);
}

// Returns null for anything this site didn't seal for the same purpose.
export async function unseal(env, purpose, text) {
  try {
    const bytes = fromBase64Url(text);
    const opened = await crypto.subtle.decrypt(
      algorithm(bytes.subarray(0, 12), purpose),
      await key(env),
      bytes.subarray(12),
    );
    return JSON.parse(new TextDecoder().decode(opened));
  } catch {
    return null;
  }
}
