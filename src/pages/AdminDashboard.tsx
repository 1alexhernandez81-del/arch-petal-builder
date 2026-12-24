import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { PrimaryWordmark } from "@/components/Logo";
import EventCalendar from "@/components/admin/EventCalendar";
import InquiryDetail from "@/components/admin/InquiryDetail";
import InquiryRow from "@/components/admin/InquiryRow";
import { Button } from "@/components/ui/button";
import { useInquiries } from "@/hooks/use-inquiries";
import { useSEO } from "@/hooks/use-seo";
import { STATUSES, STATUS_LABEL, bySoonest, isWaiting, matches, toCsv, type Inquiry, type Status } from "@/lib/inquiry";

type Filter = "all" | Status;
type View = "inquiries" | "events";

const inFilter = (i: Inquiry, f: Filter) => f === "all" || (f === "new" ? isWaiting(i) : i.status === f);

const EMPTY: Record<Filter, string> = {
  all: "No inquiries yet. New ones from the website show up here.",
  new: "You are all caught up. Nobody is waiting for a reply.",
  contacted: "Nobody is marked contacted right now.",
  booked: "No bookings yet. Mark an inquiry as booked and it shows up here.",
  closed: "Nothing is closed.",
};

const AdminDashboard = () => {
  const { inquiries, userId, error, reload, setStatus, signOut } = useInquiries();
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const selectedId = params.get("id");
  const view: View = params.get("view") === "events" ? "events" : "inquiries";

  const all = useMemo(() => inquiries ?? [], [inquiries]);
  const waiting = all.filter((i) => isWaiting(i)).length;
  useSEO({ title: `${waiting ? `(${waiting}) ` : ""}Inquiries | Arch & Petal Co.`, description: "Admin", noindex: true });

  const shown = useMemo(
    () => all.filter((i) => inFilter(i, filter) && matches(i, search)).sort(bySoonest()),
    [all, filter, search],
  );
  const selected = all.find((i) => i.id === selectedId);
  const sameDay = selected?.event_date
    ? all.filter((i) => i.id !== selected.id && i.event_date === selected.event_date && i.status !== "closed")
    : [];

  // The open inquiry lives in the address, so the phone's back button returns to the list.
  const open = (id: string) => setParams({ id });
  const show = (v: View) => setParams(v === "events" ? { view: "events" } : {});

  const download = () => {
    const url = URL.createObjectURL(new Blob(["\uFEFF" + toCsv(shown)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "arch-and-petal-inquiries.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const tab = (v: View) =>
    `font-body text-[15px] py-4 border-b-2 transition-colors ${
      view === v && !(selected && view === "events") ? "border-brand-bronze text-brand-onyx font-medium" : "border-transparent text-muted-foreground hover:text-brand-onyx"
    }`;

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-brand-ivory">
      <header className="bg-white border-b border-brand-beige px-5 lg:px-8 flex items-center gap-5 lg:gap-10">
        <PrimaryWordmark className="hidden sm:block w-36" />
        <nav aria-label="Portal" className="flex gap-6">
          <button type="button" onClick={() => show("inquiries")} aria-current={view === "inquiries" ? "page" : undefined} className={tab("inquiries")}>Inquiries</button>
          <button type="button" onClick={() => show("events")} aria-current={view === "events" ? "page" : undefined} className={tab("events")}>Upcoming events</button>
        </nav>
        <button type="button" onClick={signOut} className="ml-auto font-body text-[15px] text-muted-foreground hover:text-brand-onyx py-4">Sign out</button>
      </header>

      {error && (
        <div role="alert" className="bg-destructive text-white font-body text-[15px] px-5 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          {error}
          <button type="button" onClick={() => (userId ? reload() : window.location.reload())} className="underline underline-offset-4">Try again</button>
        </div>
      )}

      {inquiries === null ? (
        !error && <p role="status" className="font-body text-base text-muted-foreground p-10 text-center">Loading your inquiries...</p>
      ) : view === "events" ? (
        <main className="flex-1 lg:overflow-y-auto"><h1 className="sr-only">Upcoming events</h1><EventCalendar inquiries={all} onOpen={open} /></main>
      ) : (
        <main className="flex-1 lg:grid lg:grid-cols-[minmax(360px,26rem)_1fr] lg:min-h-0">
          <div className={`${selected ? "hidden lg:flex" : "flex"} flex-col bg-white border-r border-brand-beige lg:min-h-0`}>
            <div className="px-5 pt-6 pb-4 border-b border-brand-beige">
              <h1 className="font-heading text-4xl text-brand-onyx">
                {waiting === 0 ? "All caught up" : waiting === 1 ? "1 person is waiting" : `${waiting} people are waiting`}
              </h1>
              <div className="relative mt-4">
                <Search aria-hidden className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <label htmlFor="inquiry-search" className="sr-only">Search inquiries</label>
                <input
                  id="inquiry-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, phone or message"
                  className="w-full font-body text-base text-brand-onyx bg-white border border-brand-taupe/70 pl-10 pr-3 py-2.5 placeholder:text-muted-foreground focus:outline-none focus:border-brand-bronze focus:ring-1 focus:ring-brand-bronze"
                />
              </div>
              <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2 mt-3">
                {(["all", ...STATUSES] as Filter[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                    className={`font-body text-sm px-3 py-2 border transition-colors ${
                      filter === f ? "bg-brand-onyx border-brand-onyx text-white" : "border-brand-beige text-brand-onyx hover:border-brand-bronze"
                    }`}
                  >
                    {f === "all" ? "All" : STATUS_LABEL[f]} {all.filter((i) => inFilter(i, f)).length}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 lg:overflow-y-auto">
              {shown.length === 0 ? (
                <p className="font-body text-base text-muted-foreground px-5 py-14 text-center">{search ? `Nothing matches "${search}".` : EMPTY[filter]}</p>
              ) : (
                <>
                  <ul>{shown.map((i) => <InquiryRow key={i.id} inquiry={i} active={i.id === selectedId} onOpen={open} />)}</ul>
                  <div className="p-5">
                    <Button type="button" variant="outline" size="sm" onClick={download}>Download as a spreadsheet</Button>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className={`${selected ? "block" : "hidden lg:block"} lg:overflow-y-auto`}>
            {selected && userId ? (
              <InquiryDetail key={selected.id} inquiry={selected} sameDay={sameDay} userId={userId} onBack={() => show("inquiries")} onOpen={open} onStatus={setStatus} onSummarized={reload} />
            ) : (
              <p className="font-body text-base text-muted-foreground px-8 py-24 text-center">Choose someone from the list to read their message and write back.</p>
            )}
          </div>
        </main>
      )}
    </div>
  );
};

export default AdminDashboard;
