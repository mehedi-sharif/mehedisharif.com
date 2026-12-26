import { alertMehedi, escapeHtml } from "../../../src/lib/handoff/notify.js";
import { page } from "../../../src/lib/handoff/page.js";
import {
  confirmRequest,
  getByConfirmToken,
  isConfigured,
  saveConfirmedContact,
} from "../../../src/lib/handoff/store.js";
import { isAsleep } from "../../../src/lib/handoff/time.js";

const details = ({ links, name, email, ...project }) =>
  Object.entries({
    Project: project.title,
    Brief: project.brief,
    Budget: project.budget,
    Deadline: project.deadline,
    Links: links.join("\n"),
    From: `${name}, ${email}`,
    "Time zone": project.timeZone,
  })
    .filter(([, value]) => value)
    .map(([label, value]) => `<dt>${label}</dt><dd>${escapeHtml(value)}</dd>`)
    .join("");

async function handle({ request, env, waitUntil }) {
  const now = Date.now();
  const token = new URL(request.url).searchParams.get("t") || "";
  let found = isConfigured(env) ? await getByConfirmToken(env, token) : null;
  const unconfirmed = found?.status === "unconfirmed";
  if (!found || found.status === "expired")
    return page(
      "This link has expired",
      "<p>Ask your agent to send the project again.</p>",
      404,
    );

  // Email scanners open links, so opening the page alone never confirms anything.
  if (request.method === "GET" && unconfirmed)
    return page(
      "Send this to Mehedi?",
      `<p>This is everything your agent wrote for Mehedi Sharif. If something is wrong, close this page and ask your agent to send a corrected version.</p>
<dl>${details(found.project)}</dl>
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
