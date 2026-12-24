import { useState } from "react";
import { Copy, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { REPLIES, dialable, eventKind, type Inquiry } from "@/lib/inquiry";
import { adminField } from "./AdminCard";

interface Props {
  inquiry: Inquiry;
  onUsed: () => void;
}

const ReplyBox = ({ inquiry, onUsed }: Props) => {
  const [picked, setPicked] = useState(REPLIES[0].id);
  const [text, setText] = useState(() => REPLIES[0].write(inquiry));
  const [copied, setCopied] = useState(false);

  const pick = (id: string) => {
    const reply = REPLIES.find((r) => r.id === id);
    if (!reply) return;
    setPicked(id);
    setText(reply.write(inquiry));
  };

  const subject = `Your ${eventKind(inquiry)} with Arch & Petal`;
  const mail = `mailto:${encodeURIComponent(inquiry.email).replace("%40", "@")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  const sms = inquiry.phone ? `sms:${dialable(inquiry.phone)}?&body=${encodeURIComponent(text)}` : "";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      onUsed();
    } catch {
      setCopied(false);
    }
  };

  return (
    <section aria-labelledby="reply-title" className="bg-white border border-brand-beige p-5 sm:p-6">
      <h3 id="reply-title" className="font-heading text-2xl text-brand-onyx">Write back</h3>
      <div className="flex flex-wrap gap-2 mt-4">
        {REPLIES.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={picked === r.id}
            onClick={() => pick(r.id)}
            className={`font-body text-sm px-3 py-2 border transition-colors ${
              picked === r.id ? "border-brand-onyx bg-brand-onyx text-white" : "border-brand-beige text-brand-onyx hover:border-brand-bronze"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <label htmlFor="reply-text" className="sr-only">Your reply</label>
      <textarea id="reply-text" rows={6} value={text} onChange={(e) => setText(e.target.value)} className={`${adminField} mt-4 resize-y leading-relaxed`} />
      <div className="flex flex-wrap gap-3 mt-3">
        {sms && (
          <Button asChild size="sm">
            <a href={sms} onClick={onUsed}><MessageSquare /> Open in texts</a>
          </Button>
        )}
        <Button asChild size="sm" variant={sms ? "outline" : "default"}>
          <a href={mail} onClick={onUsed}><Mail /> Open in email</a>
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={copy}>
          <Copy /> <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </Button>
      </div>
      <p className="font-body text-sm text-muted-foreground mt-3">It opens in your own app, so you can read it over before it sends.</p>
    </section>
  );
};

export default ReplyBox;
