import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Mail, MessageSquare, Phone } from "lucide-react";
import {
  STATUSES,
  STATUS_LABEL,
  countdown,
  dialable,
  formatEventDate,
  formatPhone,
  isPast,
  parseMessage,
  type Inquiry,
  type Status,
} from "@/lib/inquiry";
import { supabase } from "@/integrations/supabase/client";
import { opportunity } from "@/lib/packages";
import Notes from "./Notes";
import ReplyBox from "./ReplyBox";

interface Props {
  inquiry: Inquiry;
  sameDay: Inquiry[];
  userId: string;
  onBack: () => void;
  onOpen: (id: string) => void;
  onStatus: (id: string, status: Status) => Promise<boolean>;
  /** Called once a missing summary has been written, so the list can load it. */
  onSummarized: () => Promise<void> | void;
}

/** Inquiries whose summary was already asked for in this visit, so it is asked for once. */
const asked = new Set<string>();

const action =
  "flex-1 sm:flex-none inline-flex items-center justify-center gap-2 font-body font-medium text-[15px] text-brand-onyx border border-brand-onyx/40 px-5 py-3 hover:bg-brand-onyx hover:text-white transition-colors [&_svg]:size-4";

const InquiryDetail = ({ inquiry, sameDay, userId, onBack, onOpen, onStatus, onSummarized }: Props) => {
  const [replied, setReplied] = useState(false);
  const [error, setError] = useState("");
  const [writing, setWriting] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const { service, city, text } = parseMessage(inquiry.message);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  // Inquiries from before summaries existed, or whose summary failed, get one when opened.
  useEffect(() => {
    if (inquiry.ai_summary || asked.has(inquiry.id)) return;
    asked.add(inquiry.id);
    setWriting(true);
    supabase.functions
      .invoke("summarize-inquiry", { body: { id: inquiry.id } })
      .then(({ error: summaryError }) => {
        if (summaryError) console.error("Summary error:", summaryError);
        return onSummarized();
      })
      .catch((summaryError) => console.error("Summary error:", summaryError))
      .finally(() => setWriting(false));
  }, [inquiry.id, inquiry.ai_summary, onSummarized]);

  const change = async (status: Status) => {
    setError("");
    setReplied(false);
    if (!(await onStatus(inquiry.id, status))) setError("That change did not save. Try again.");
  };

  const facts: [string, string][] = [
    ["Event", inquiry.event_type],
    ["Date", inquiry.event_date ? `${formatEventDate(inquiry.event_date)} (${countdown(inquiry.event_date).toLowerCase()})` : "Not given"],
    ["Package", opportunity(inquiry.package) || "Not chosen (sent before packages were asked)"],
    ...(service ? [["Wants", service] as [string, string]] : []),
    ...(city ? [["Where", city] as [string, string]] : []),
    ["Received", new Date(inquiry.created_at).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })],
  ];

  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 py-6 lg:py-10 space-y-6">
      <button type="button" onClick={onBack} className="lg:hidden inline-flex items-center gap-2 font-body text-[15px] text-brand-onyx py-2 -my-2">
        <ArrowLeft className="w-4 h-4" /> All inquiries
      </button>

      <header>
        <h2 ref={heading} tabIndex={-1} className="font-heading text-4xl text-brand-onyx focus:outline-none break-words">{inquiry.name}</h2>
        <p className="font-body text-[15px] text-muted-foreground mt-2 break-words">
          {inquiry.phone && <>{formatPhone(inquiry.phone)}<br className="sm:hidden" /><span className="hidden sm:inline"> &nbsp; </span></>}
          {inquiry.email}
        </p>
        <div className="flex gap-3 mt-5">
          {inquiry.phone && (
            <>
              <a href={`tel:${dialable(inquiry.phone)}`} className={action}><Phone aria-hidden /> Call</a>
              <a href={`sms:${dialable(inquiry.phone)}`} className={action}><MessageSquare aria-hidden /> Text</a>
            </>
          )}
          <a href={`mailto:${inquiry.email}`} className={action}><Mail aria-hidden /> Email</a>
        </div>
      </header>

      <div>
        <p id="status-label" className="font-body font-medium text-sm text-brand-onyx mb-2">Where this one stands</p>
        <div role="group" aria-labelledby="status-label" className="grid grid-cols-2 sm:grid-cols-4 border border-brand-taupe/70 bg-white">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={inquiry.status === s}
              onClick={() => inquiry.status !== s && change(s)}
              className={`font-body text-[15px] px-2 py-3 transition-colors ${
                inquiry.status === s ? "bg-brand-onyx text-white font-medium" : "text-brand-onyx hover:bg-brand-ivory"
              }`}
            >
              {STATUS_LABEL[s]}
            </button>
          ))}
        </div>
        {error && <p role="alert" className="font-body text-sm text-destructive mt-2">{error}</p>}
      </div>

      {sameDay.length > 0 && !isPast(inquiry) && (
        <div className="border border-brand-bronze bg-white p-4 font-body text-[15px] text-brand-onyx">
          Same day as{" "}
          {sameDay.map((o, i) => (
            <span key={o.id}>
              {i > 0 && ", "}
              <button type="button" onClick={() => onOpen(o.id)} className="font-medium text-brand-bronze underline underline-offset-4">{o.name}</button>
              {o.status === "booked" ? " (booked)" : ""}
            </span>
          ))}
          .
        </div>
      )}

      <section aria-labelledby="summary-heading" className="bg-brand-warm-white border border-brand-beige p-5 sm:p-6">
        <h3 id="summary-heading" className="font-body font-medium text-sm text-brand-onyx">Summary</h3>
        <p role={writing ? "status" : undefined} className={`font-body text-base leading-relaxed break-words mt-2 ${inquiry.ai_summary ? "text-brand-onyx" : "text-muted-foreground"}`}>
          {inquiry.ai_summary || (writing ? "Writing a summary..." : "No summary yet. It will be tried again the next time you open this inquiry.")}
        </p>
        {inquiry.ai_summary && <p className="font-body text-xs text-muted-foreground mt-2">Written by AI from the inquiry below. Check the details before you quote.</p>}
      </section>

      <section aria-label="Inquiry" className="bg-white border border-brand-beige p-5 sm:p-6">
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="font-body text-sm text-muted-foreground">{k}</dt>
              <dd className="font-body text-base text-brand-onyx mt-0.5 break-words">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="font-body text-base text-brand-onyx leading-relaxed whitespace-pre-line break-words border-t border-brand-beige/70 mt-5 pt-5">{text}</p>
      </section>

      <ReplyBox inquiry={inquiry} onUsed={() => setReplied(true)} />
      {replied && inquiry.status === "new" && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-3 bg-brand-onyx text-white p-4 font-body text-[15px]">
          Did you send it?
          <button type="button" onClick={() => change("contacted")} className="font-medium bg-white text-brand-onyx px-4 py-2">Yes, mark as contacted</button>
        </div>
      )}

      <Notes inquiryId={inquiry.id} userId={userId} />
    </article>
  );
};

export default InquiryDetail;
