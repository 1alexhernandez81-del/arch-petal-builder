import { countdown, isPast, parseMessage, toLocalDate, type Inquiry } from "@/lib/inquiry";
import StatusTag from "./StatusTag";

/** Every open event still ahead, month by month. */
const EventCalendar = ({ inquiries, onOpen }: { inquiries: Inquiry[]; onOpen: (id: string) => void }) => {
  const ahead = inquiries
    .filter((i) => i.event_date && !isPast(i) && i.status !== "closed")
    .sort((a, b) => a.event_date!.localeCompare(b.event_date!));

  if (ahead.length === 0) {
    return <p className="font-body text-base text-muted-foreground px-5 py-16 text-center">No upcoming events yet. They show up here as soon as someone sends a date.</p>;
  }

  const months = new Map<string, Inquiry[]>();
  for (const i of ahead) {
    const key = toLocalDate(i.event_date!).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    months.set(key, [...(months.get(key) ?? []), i]);
  }

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8 space-y-10">
      {[...months].map(([month, items]) => (
        <section key={month} aria-label={month}>
          <h2 className="font-heading text-3xl text-brand-onyx mb-3">{month}</h2>
          <ul className="bg-white border border-brand-beige divide-y divide-brand-beige/70">
            {items.map((i) => {
              const d = toLocalDate(i.event_date!);
              return (
                <li key={i.id}>
                  <button type="button" onClick={() => onOpen(i.id)} className="w-full text-left grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 px-4 sm:px-5 py-4 hover:bg-brand-ivory">
                    <span className="text-center">
                      <span className="block font-body text-sm text-muted-foreground">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                      <span className="block font-heading text-3xl leading-none text-brand-onyx">{d.getDate()}</span>
                    </span>
                    <span className="min-w-0">
                      <span className="block font-body font-semibold text-base text-brand-onyx truncate">{i.name}</span>
                      <span className="block font-body text-sm text-muted-foreground truncate">
                        {i.event_type}, {countdown(i.event_date!).toLowerCase()}
                        {parseMessage(i.message).city && `, ${parseMessage(i.message).city}`}
                      </span>
                    </span>
                    <StatusTag status={i.status} />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
};

export default EventCalendar;
