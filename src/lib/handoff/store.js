// Projects and messages, kept as notes on the client's GoHighLevel contact.
// Each note has a readable copy for people and a sealed record for this code.
import { addTags, contactPath, ghl, removeTags, upsertContact } from "./ghl.js";
import { hasKey, seal, unseal } from "./seal.js";
import { localTime } from "./time.js";

const DAY = 86_400_000;
const CONFIRM_WITHIN = 7 * DAY;
const MAX_PER_ADDRESS = 5; // In 24 hours.
const MAX_UNCONFIRMED = 30; // Addresses across the whole site, in 24 hours.
const MAX_MESSAGES = 60;
const MAX_CONTACTS = 20;
const TAG = {
  all: "agent-handoff",
  waiting: "agent-handoff-waiting",
  unconfirmed: "agent-handoff-unconfirmed",
};
const RECORD = /record:([\w-]+)/;

export class LimitError extends Error {}

export const isConfigured = (env) =>
  Boolean(env.GHL_TOKEN && env.GHL_LOCATION_ID && hasKey(env));

// The CRM may treat a note as HTML, so the readable copy has no angle brackets.
const readable = (text) => text.replaceAll("<", "‹").replaceAll(">", "›");
const noteBody = async (env, text, record) =>
  `${readable(text)}\n\nUsed by the website, please don't edit: record:${await seal(env, "note", record)}`;

async function projectNote(env, project) {
  const state = project.confirmedAt ? "" : " (not confirmed by the client)";
  return {
    title: readable(`Agent project${state}: ${project.title}`),
    body: await noteBody(
      env,
      [
        `Agent project${state}: ${project.title}`,
        `From: ${project.name}, ${project.email}`,
        `Budget: ${project.budget || "not given"}`,
        `Deadline: ${project.deadline || "not given"}`,
        ...(project.links.length ? [`Links: ${project.links.join(" ")}`] : []),
        "",
        project.brief,
      ].join("\n"),
      { type: "project", ...project },
    ),
  };
}

// Reads every handoff on a contact and works out each one's status from its messages.
async function readContact(env, contactId) {
  let notes;
  try {
    ({ notes } = await ghl(env, "GET", contactPath(contactId, "/notes")));
  } catch (error) {
    // The contact was deleted in the CRM.
    if ([400, 404].includes(error.status)) return [];
    throw error;
  }
  const records = await Promise.all(
    (notes ?? []).map(async ({ id, body }) => {
      const [, sealed] = (body || "").match(RECORD) ?? [];
      const record = sealed && (await unseal(env, "note", sealed));
      return record ? { ...record, noteId: id } : null;
    }),
  );
  const messages = records
    .filter((record) => record?.type === "message")
    .sort((a, b) => a.at - b.at);

  return records
    .filter((record) => record?.type === "project")
    .map(({ type, noteId, ...project }) => {
      const conversation = messages.filter(({ to }) => to === noteId);
      const last = conversation.at(-1);
      let status = "waiting";
      if (!project.confirmedAt)
        status =
          project.createdAt < Date.now() - CONFIRM_WITHIN
            ? "expired"
            : "unconfirmed";
      else if (last?.sender === "mehedi")
        status = last.kind === "declined" ? "closed" : "answered";
      return {
        id: `${contactId}.${noteId}`,
        contactId,
        noteId,
        project,
        status,
        messages: conversation,
        updatedAt: last?.at ?? project.confirmedAt ?? project.createdAt,
      };
    });
}

export async function getRequest(env, id) {
  const [contactId, noteId] = id.split(".");
  if (!contactId || !noteId) return null;
  const requests = await readContact(env, contactId);
  return requests.find((request) => request.noteId === noteId) ?? null;
}

async function getSealed(env, purpose, text) {
  const id = await unseal(env, purpose, text);
  return id ? getRequest(env, id) : null;
}
export const getByCode = (env, code) => getSealed(env, "code", code);
export const getByConfirmToken = (env, token) =>
  getSealed(env, "confirm", token);

// Every new project emails an address nobody has checked yet, so the site stops
// after a set number. Search results lag by a few seconds, so a fast burst can
// go slightly over.
async function checkDailyCap(env, now) {
  const { total } = await ghl(env, "POST", "/contacts/search", {
    locationId: env.GHL_LOCATION_ID,
    pageLimit: 1,
    filters: [
      { field: "tags", operator: "eq", value: TAG.unconfirmed },
      {
        field: "dateUpdated",
        operator: "range",
        value: { gte: new Date(now - DAY).toISOString() },
      },
    ],
  });
  if (total >= MAX_UNCONFIRMED) throw new LimitError();
}

const isSame = (project, input) =>
  Object.keys(input).every(
    (key) => JSON.stringify(project[key]) === JSON.stringify(input[key]),
  );

export async function createRequest(env, input, now) {
  await checkDailyCap(env, now);
  // Only the address is saved until its owner confirms, so a stranger can't
  // rename an existing contact.
  const contactId = await upsertContact(env, { email: input.email });
  const recent = (await readContact(env, contactId)).filter(
    ({ project }) => project.createdAt > now - DAY,
  );
  // Agents retry, so sending the same project again returns the first one.
  const earlier = recent.find(
    ({ status, project }) => status === "unconfirmed" && isSame(project, input),
  );
  if (earlier)
    return { code: await seal(env, "code", earlier.id), alreadySent: true };
  if (recent.length >= MAX_PER_ADDRESS) throw new LimitError();

  const project = { ...input, createdAt: now, confirmedAt: 0, alertedAt: 0 };
  await addTags(env, contactId, [TAG.unconfirmed]);
  const { note } = await ghl(
    env,
    "POST",
    contactPath(contactId, "/notes"),
    await projectNote(env, project),
  );
  const id = `${contactId}.${note.id}`;
  return {
    contactId,
    noteId: note.id,
    code: await seal(env, "code", id),
    confirmToken: await seal(env, "confirm", id),
  };
}

export const deleteRequest = (env, { contactId, noteId }) =>
  ghl(
    env,
    "DELETE",
    contactPath(contactId, `/notes/${encodeURIComponent(noteId)}`),
  );

const saveProject = async (env, { contactId, noteId }, project) =>
  ghl(
    env,
    "PUT",
    contactPath(contactId, `/notes/${encodeURIComponent(noteId)}`),
    await projectNote(env, project),
  );

export async function confirmRequest(env, request, now) {
  // The tag comes first. If saving then fails, the client can press the button
  // again, and until then the request still counts as unconfirmed.
  await addTags(env, request.contactId, [TAG.all, TAG.waiting]);
  const project = { ...request.project, confirmedAt: now };
  await saveProject(env, request, project);
  return { ...request, project, status: "waiting", updatedAt: now };
}

export async function saveConfirmedContact(env, { contactId, project }) {
  const [firstName, ...rest] = project.name.split(/\s+/);
  await upsertContact(env, {
    email: project.email,
    firstName,
    ...(rest.length && { lastName: rest.join(" ") }),
  });
  await removeTags(env, contactId, [TAG.unconfirmed]);
}

export const markAlerted = (env, request, now) =>
  saveProject(env, request, { ...request.project, alertedAt: now });

export async function listRequests(env, status) {
  const { contacts } = await ghl(env, "POST", "/contacts/search", {
    locationId: env.GHL_LOCATION_ID,
    pageLimit: MAX_CONTACTS,
    filters: [
      {
        field: "tags",
        operator: "eq",
        value: status === "waiting" ? TAG.waiting : TAG.all,
      },
    ],
    sort: [{ field: "dateUpdated", direction: "desc" }],
  });
  const requests = await Promise.all(
    contacts.map(({ id }) => readContact(env, id)),
  );
  return {
    requests: requests
      .flat()
      .filter((request) => request.status === status)
      .sort((a, b) => b.updatedAt - a.updatedAt),
    more: contacts.length === MAX_CONTACTS,
  };
}

// A repeated call with the same text is ignored, because agents retry.
export async function addMessage(env, request, { sender, kind, body }, now) {
  const last = request.messages.at(-1);
  if (last?.sender === sender && last.body === body) return false;
  if (request.messages.length >= MAX_MESSAGES) throw new LimitError();

  if (sender === "client") await addTags(env, request.contactId, [TAG.waiting]);
  const who = sender === "client" ? request.project.name : "Mehedi";
  const title = `${who} on "${request.project.title}"`;
  await ghl(env, "POST", contactPath(request.contactId, "/notes"), {
    title: readable(title),
    body: await noteBody(env, `${title}, ${localTime(now)}\n\n${body}`, {
      type: "message",
      to: request.noteId,
      sender,
      kind,
      body,
      at: now,
    }),
  });
  return true;
}

// Takes a contact off the waiting list once Mehedi has answered all its projects.
export async function clearWaiting(env, contactId) {
  const requests = await readContact(env, contactId);
  if (!requests.some(({ status }) => status === "waiting"))
    await removeTags(env, contactId, [TAG.waiting]);
}
