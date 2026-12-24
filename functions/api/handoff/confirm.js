import { alertMehedi, escapeHtml } from "../../../src/lib/handoff/notify.js";
import { page } from "../../../src/lib/handoff/page.js";
import {
  CONFIRM_WITHIN,
  confirmRequest,
  getByConfirmToken,
  isConfigured,
  saveConfirmedContact,
} from "../../../src/lib/handoff/store.js";
import { isAsleep } from "../../../src/lib/handoff/time.js";

async function handle({ request, env, waitUntil }) {
  const now = Date.now();
  const token = new URL(request.url).searchParams.get("t") || "";
  let found = isConfigured(env) ? await getByConfirmToken(env, token) : null;
  const unconfirmed = found?.status === "unconfirmed";
  if (!found || (unconfirmed && found.project.createdAt < now - CONFIRM_WITHIN))
    return page(
      "This link has expired",
      "<p>Ask your agent to send the project again.</p>",
      404,
    );

  // Email scanners open links, so opening the page alone never confirms anything.
  if (request.method === "GET" && unconfirmed)
    return page(
      "Send this to Mehedi?",
      `<p><strong>${escapeHtml(found.project.title)}</strong></p>
<p>Your agent wrote a project brief for Mehedi Sharif. He'll see the brief, its links, your name and your email.</p>
<form method="post"><button>Yes, send it</button></form>`,
    );

  if (unconfirmed) {
    found = await confirmRequest(env, found, now);
    waitUntil(alertMehedi(env, found, "new_project", found.project.brief, now));
    waitUntil(
      saveConfirmedContact(env, found).catch((error) =>
        console.error({ step: "save contact", error: String(error) }),
      ),
    );
  }
  return page(
    "Mehedi has your project",
    `<p>${
      isAsleep(now)
        ? "It's night in Bangladesh, so he'll see it after 8 AM his time (UTC+6)."
        : "It's in his inbox now."
    } You'll get his reply by email, and your agent can check for it too.</p>`,
  );
}

export async function onRequest(context) {
  if (!["GET", "POST"].includes(context.request.method))
    return new Response("Method not allowed", {
      status: 405,
      headers: { Allow: "GET, POST" },
    });
  try {
    return await handle(context);
  } catch (error) {
    console.error({ step: "confirm", error: String(error) });
    return page(
      "That didn't work",
      "<p>Please open the link in your email again in a few minutes.</p>",
      502,
    );
  }
}
