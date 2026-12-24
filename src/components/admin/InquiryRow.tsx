import { countdown, formatEventDate, isPast, parseMessage, waitingFor, type Inquiry } from "@/lib/inquiry";
import { opportunity } from "@/lib/packages";
import StatusTag from "./StatusTag";

interface Props {
  inquiry: Inquiry;
  active: boolean;
  onOpen: (id: string) => void;
}

const InquiryRow = ({ inquiry, active, onOpen }: Props) => {
  const { service, text } = parseMessage(inquiry.message);
  const past = isPast(inquiry);
  const worth = opportunity(inquiry.package);
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(inquiry.id)}
        aria-current={active ? "true" : undefined}
        className={`w-full text-left px-5 py-4 border-b border-brand-beige/70 transition-colors ${
          active ? "bg-brand-warm-white shadow-[inset_3px_0_0_#7D6239]" : "bg-white hover:bg-brand-ivory"
        }`}
      >
        <span className="flex items-start justify-between gap-3">
          <span className="font-body font-semibold text-base text-brand-onyx min-w-0 truncate">{inquiry.name}</span>
          <StatusTag status={inquiry.status} past={past} />
        </span>
        <span className="block font-body text-sm text-brand-onyx mt-1">
          {inquiry.event_type}
          {inquiry.event_date ? `, ${formatEventDate(inquiry.event_date)}` : ", no date yet"}
        </span>
        {worth && <span className="block font-body font-medium text-sm text-brand-bronze mt-1 truncate">{worth}</span>}
        <span className="block font-body text-sm text-muted-foreground mt-1 truncate">{inquiry.ai_summary || service || text}</span>
        <span className="flex justify-between gap-3 font-body text-xs mt-2">
          <span className={past ? "text-muted-foreground" : "font-medium text-brand-bronze"}>
            {inquiry.event_date && !(past && inquiry.status === "new") ? countdown(inquiry.event_date) : ""}
          </span>
          <span className="text-muted-foreground">
            {inquiry.status === "new" && !past ? `Waiting ${waitingFor(inquiry.created_at)}`.replace("Waiting today", "Came in today") : `Received ${new Date(inquiry.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`}
          </span>
        </span>
      </button>
    </li>
  );
};

export default InquiryRow;
