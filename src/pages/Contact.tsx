import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { buildMessage } from "@/lib/inquiry";
import { PACKAGE_CHOICES, isPackage } from "@/lib/packages";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

const eventTypes = [
  "Baby Shower",
  "Birthday",
  "Bridal Shower",
  "Wedding",
  "Proposal",
  "Corporate Event",
  "Brand Activation",
  "Other",
];

const serviceTypes = [
  "Flower Wall",
  "Floral Arch",
  "Balloon Arch",
  "Balloon Garland",
  "Backdrop Design",
  "Table Centerpieces",
  "Full Event Styling",
  "Not sure yet",
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  serviceType: "",
  package: "",
  eventDate: "",
  city: "",
  message: "",
};

/** The database code loads when someone starts the form, not when the page opens. */
const loadDatabase = () => import("@/integrations/supabase/client");

const todayLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const ContactPage = () => {
  const [params] = useSearchParams();
  const asked = params.get("service") ?? "";
  const askedPackage = params.get("package") ?? "";
  const [form, setForm] = useState({
    ...emptyForm,
    serviceType: serviceTypes.includes(asked) ? asked : "",
    package: isPackage(askedPackage) ? askedPackage : "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useSEO({
    title: "Get a Quote | Arch & Petal Co.",
    description:
      "Get a quote for your next event. Flower walls, arches, and backdrops for baby showers, birthdays, weddings, and brand activations in the Bay Area and Sacramento.",
  });

  const set =
    (k: keyof typeof emptyForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const { supabase } = await loadDatabase();
      // The ID is made here because visitors cannot read inquiries back after saving.
      const id = crypto.randomUUID();
      const { error } = await supabase.from("contact_submissions").insert({
        id,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        event_type: form.eventType,
        event_date: form.eventDate || null,
        package: form.package,
        message: buildMessage(form),
      });
      if (error) throw error;
      // The summary for the portal is written in the background. The inquiry is already saved either way.
      supabase.functions
        .invoke("summarize-inquiry", { body: { id } })
        .then(({ error: summaryError }) => summaryError && console.error("Summary error:", summaryError))
        .catch((summaryError) => console.error("Summary error:", summaryError));
      setStatus("sent");
      setForm(emptyForm);
    } catch (err) {
      console.error("Submit error:", err);
      setStatus("error");
    }
  };

  const label = "block font-body font-medium text-sm text-brand-onyx mb-2";
  const field =
    "w-full bg-white border border-brand-taupe/70 font-body text-base text-brand-onyx px-4 py-3 focus:outline-none focus:border-brand-bronze focus:ring-1 focus:ring-brand-bronze transition-colors";

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="bg-brand-warm-white pt-28 pb-20 md:pt-36 md:pb-28 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-20">
          <div>
            <h1 className="font-heading text-5xl md:text-6xl text-brand-onyx leading-[1.05] mb-5">Tell us about your event</h1>
            <p className="font-body text-base text-muted-foreground leading-relaxed">
              Share the date, the place and the look you have in mind. We will come back with ideas and a price.
            </p>
            <dl className="mt-10 space-y-6 font-body text-base">
              <div>
                <dt className="font-medium text-brand-onyx">Need a fast answer?</dt>
                <dd className="text-muted-foreground mt-1">
                  Message us on Instagram at{" "}
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-brand-bronze underline underline-offset-4">
                    {INSTAGRAM_HANDLE}
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt className="font-medium text-brand-onyx">Where we work</dt>
                <dd className="text-muted-foreground mt-1">The Bay Area and Sacramento</dd>
              </div>
              <div>
                <dt className="font-medium text-brand-onyx">When to book</dt>
                <dd className="text-muted-foreground mt-1">4 to 6 weeks ahead is best. Closer than that? Ask anyway.</dd>
              </div>
            </dl>
          </div>

          {status === "sent" ? (
            <div role="status" className="bg-white border border-brand-beige p-8 md:p-12 self-start">
              <h2 className="font-heading text-4xl text-brand-onyx mb-4">Thank you, we have it.</h2>
              <p className="font-body text-base text-muted-foreground leading-relaxed">
                We will reply by email or phone. If your event is coming up soon, message{" "}
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-brand-bronze underline underline-offset-4">
                  {INSTAGRAM_HANDLE}
                </a>{" "}
                on Instagram too.
              </p>
              <Button variant="outline" size="sm" className="mt-8" onClick={() => setStatus("idle")}>
                Send another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} onFocus={() => void loadDatabase()} className="bg-white border border-brand-beige p-6 md:p-10 grid sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <label htmlFor="c-name" className={label}>Your name</label>
                <input id="c-name" type="text" required maxLength={100} autoComplete="name" className={field} value={form.name} onChange={set("name")} />
              </div>
              <div>
                <label htmlFor="c-email" className={label}>Email</label>
                <input id="c-email" type="email" required maxLength={255} autoComplete="email" className={field} value={form.email} onChange={set("email")} />
              </div>
              <div>
                <label htmlFor="c-phone" className={label}>Phone (optional)</label>
                <input id="c-phone" type="tel" maxLength={20} autoComplete="tel" className={field} value={form.phone} onChange={set("phone")} />
              </div>
              <div>
                <label htmlFor="c-event" className={label}>Type of event</label>
                <select id="c-event" required className={field} value={form.eventType} onChange={set("eventType")}>
                  <option value="" disabled>Choose one</option>
                  {eventTypes.map((t) => (<option key={t} value={t}>{t}</option>))}
                </select>
              </div>
              <div>
                <label htmlFor="c-service" className={label}>What you need</label>
                <select id="c-service" required className={field} value={form.serviceType} onChange={set("serviceType")}>
                  <option value="" disabled>Choose one</option>
                  {serviceTypes.map((t) => (<option key={t} value={t}>{t}</option>))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-package" className={label}>Package</label>
                <select id="c-package" required className={field} value={form.package} onChange={set("package")}>
                  <option value="" disabled>Choose one</option>
                  {PACKAGE_CHOICES.map((p) => (<option key={p.value} value={p.value}>{p.label}</option>))}
                </select>
              </div>
              <div>
                <label htmlFor="c-date" className={label}>Event date (if you know it)</label>
                <input id="c-date" type="date" min={todayLocal()} className={field} value={form.eventDate} onChange={set("eventDate")} />
              </div>
              <div>
                <label htmlFor="c-city" className={label}>City or venue</label>
                <input id="c-city" type="text" maxLength={120} className={field} value={form.city} onChange={set("city")} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className={label}>Your vision</label>
                <textarea id="c-message" required maxLength={1000} rows={5} placeholder="Colors, theme, guest count, anything you have saved for inspiration" className={`${field} resize-y placeholder:text-muted-foreground`} value={form.message} onChange={set("message")} />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Send inquiry"}
                </Button>
                {status === "error" && (
                  <p role="alert" className="font-body text-sm text-destructive mt-4">
                    That did not send, and nothing you typed was lost. Try again, or message {INSTAGRAM_HANDLE} on Instagram.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
