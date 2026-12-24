import type { Tables } from "@/integrations/supabase/types";

export type Inquiry = Tables<"contact_submissions">;
export type InquiryNote = Tables<"inquiry_notes">;

export const STATUSES = ["new", "contacted", "booked", "closed"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<Status, string> = {
  new: "Needs a reply",
  contacted: "Contacted",
  booked: "Booked",
  closed: "Closed",
};

const DAY = 86_400_000;

/** Service and city are saved at the top of the message, so they show in the portal. */
export const buildMessage = (f: { serviceType: string; city: string; message: string }) =>
  [
    f.serviceType && `Interested in: ${f.serviceType}`,
    f.city.trim() && `City or venue: ${f.city.trim()}`,
    f.message.trim(),
  ]
    .filter(Boolean)
    .join("\n");

/** Takes the service and city lines back out of a saved message. Older messages have neither. */
export const parseMessage = (raw: string) => {
  const lines = raw.split("\n");
  let service = "";
  let city = "";
  if (lines[0]?.startsWith("Interested in: ")) service = lines.shift()!.slice("Interested in: ".length);
  if (lines[0]?.startsWith("City or venue: ")) city = lines.shift()!.slice("City or venue: ".length);
  return { service, city, text: lines.join("\n").trim() };
};

/** event_date is a plain calendar date. Reading it as UTC showed it a day early in California. */
export const toLocalDate = (d: string) => {
  const [y, m, day] = d.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, day);
};

export const formatEventDate = (d: string) =>
  toLocalDate(d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Whole calendar days from today to the event. Negative once it has passed. */
export const daysUntil = (eventDate: string, now = new Date()) =>
  Math.round((toLocalDate(eventDate).getTime() - startOfDay(now).getTime()) / DAY);

export const countdown = (eventDate: string, now = new Date()) => {
  const n = daysUntil(eventDate, now);
  if (n === 0) return "Today";
  if (n === 1) return "Tomorrow";
  if (n < 0) return "Date passed";
  if (n < 60) return `In ${n} days`;
  return `In ${Math.round(n / 30.4)} months`;
};

export const waitingFor = (createdAt: string, now = new Date()) => {
  const n = Math.round((startOfDay(now).getTime() - startOfDay(new Date(createdAt)).getTime()) / DAY);
  if (n <= 0) return "today";
  return n === 1 ? "1 day" : `${n} days`;
};

export const isPast = (i: Pick<Inquiry, "event_date">, now = new Date()) =>
  i.event_date !== null && daysUntil(i.event_date, now) < 0;

/** Someone who wrote in, has not been answered, and whose event has not happened yet. */
export const isWaiting = (i: Inquiry, now = new Date()) => i.status === "new" && !isPast(i, now);

/** Soonest event first, then inquiries with no date (newest first), then dates that have passed. */
export const bySoonest = (now = new Date()) => (a: Inquiry, b: Inquiry) => {
  const rank = (i: Inquiry) => (isPast(i, now) ? 2 : i.event_date ? 0 : 1);
  const r = rank(a) - rank(b);
  if (r !== 0) return r;
  if (a.event_date && b.event_date && a.event_date !== b.event_date) {
    return rank(a) === 2 ? b.event_date.localeCompare(a.event_date) : a.event_date.localeCompare(b.event_date);
  }
  return b.created_at.localeCompare(a.created_at);
};

export const matches = (i: Inquiry, search: string) => {
  const q = search.trim().toLowerCase();
  if (!q) return true;
  const digits = q.replace(/\D/g, "");
  return (
    [i.name, i.email, i.event_type, i.message, i.package ?? ""].some((v) => v.toLowerCase().includes(q)) ||
    (digits.length > 2 && (i.phone ?? "").replace(/\D/g, "").includes(digits))
  );
};

const tenDigits = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return d.length === 11 && d.startsWith("1") ? d.slice(1) : d;
};

export const formatPhone = (phone: string) => {
  const d = tenDigits(phone);
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : phone;
};

export const dialable = (phone: string) => {
  const d = tenDigits(phone);
  return d.length === 10 ? `+1${d}` : phone.replace(/[^\d+]/g, "");
};

const firstName = (name: string) => {
  const f = name.trim().split(/\s+/)[0] ?? "";
  return f ? f[0].toUpperCase() + f.slice(1) : "there";
};

/** "birthday party", not "birthday": the person writing is usually not the birthday person. */
export const eventKind = (i: Pick<Inquiry, "event_type">) =>
  i.event_type === "Other" ? "event" : i.event_type === "Birthday" ? "birthday party" : i.event_type.toLowerCase();

const eventPhrase = (i: Inquiry) => {
  const kind = eventKind(i);
  if (!i.event_date) return `your ${kind}`;
  const date = toLocalDate(i.event_date).toLocaleDateString("en-US", { month: "long", day: "numeric" });
  return `your ${kind} on ${date}`;
};

/** Starting points only. None of them promises a price, a date or that we are free. */
export const REPLIES: { id: string; label: string; write: (i: Inquiry) => string }[] = [
  {
    id: "first",
    label: "First reply",
    write: (i) =>
      `Hi ${firstName(i.name)}, this is Jasmine with Arch & Petal. Thank you for reaching out about ${eventPhrase(i)}. I would love to hear more. Is there a good time to talk today or tomorrow?`,
  },
  {
    id: "details",
    label: "Ask for details",
    write: (i) =>
      `Hi ${firstName(i.name)}, this is Jasmine with Arch & Petal. Thank you for reaching out about ${eventPhrase(i)}. So I can send you an accurate quote, could you tell me ${i.event_date ? "" : "the event date, "}the venue address, your setup time, and your colors? Any inspiration photos help too.`,
  },
  {
    id: "late",
    label: "Sorry for the wait",
    write: (i) =>
      `Hi ${firstName(i.name)}, this is Jasmine with Arch & Petal. I am sorry for the slow reply about ${eventPhrase(i)}. Your message only just reached me. Are you still looking for help with it?`,
  },
  {
    id: "follow",
    label: "Follow up",
    write: (i) =>
      `Hi ${firstName(i.name)}, it is Jasmine with Arch & Petal. I wanted to check in about ${eventPhrase(i)}. Do you have any questions, or would you like me to adjust anything?`,
  },
];

/** A leading quote keeps spreadsheet apps from running a cell that starts like a formula. */
const cell = (v: string | null) => {
  const s = v ?? "";
  return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

export const toCsv = (rows: Inquiry[]) =>
  [
    ["Name", "Email", "Phone", "Event", "Event date", "Package", "Service", "City", "Status", "Received", "Message"],
    ...rows.map((i) => {
      const m = parseMessage(i.message);
      return [i.name, i.email, i.phone ? formatPhone(i.phone) : "", i.event_type, i.event_date, i.package, m.service, m.city, i.status, i.created_at.slice(0, 10), m.text];
    }),
  ]
    .map((r) => r.map(cell).join(","))
    .join("\r\n");
