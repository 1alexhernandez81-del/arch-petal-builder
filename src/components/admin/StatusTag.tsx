import { STATUS_LABEL, type Status } from "@/lib/inquiry";

const LOOK: Record<Status, string> = {
  new: "bg-brand-bronze text-white",
  contacted: "bg-brand-beige/70 text-brand-onyx",
  booked: "bg-[#DDE5D3] text-[#38472B]",
  closed: "bg-transparent text-muted-foreground border border-brand-beige",
};

const StatusTag = ({ status, past = false }: { status: string; past?: boolean }) => {
  if (past && status === "new") {
    return <span className={`font-body font-medium text-xs px-2 py-1 whitespace-nowrap ${LOOK.closed}`}>Date passed</span>;
  }
  const s = (status in STATUS_LABEL ? status : "new") as Status;
  return <span className={`font-body font-medium text-xs px-2 py-1 whitespace-nowrap ${LOOK[s]}`}>{STATUS_LABEL[s]}</span>;
};

export default StatusTag;
