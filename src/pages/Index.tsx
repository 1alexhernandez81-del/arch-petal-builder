import Photo from "@/components/Photo";
import { picture } from "@/lib/images";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { BOOKING_LINE, INSTAGRAM_URL, SITE_URL, packages, services, steps } from "@/data/site";
import { testimonials } from "@/data/testimonials";
// Kept in /public so index.html can start loading it before the scripts arrive.
const archImg = {
  src: "/hero-arch-820.webp",
  srcSet: "/hero-arch-400.webp 400w, /hero-arch-640.webp 640w, /hero-arch-820.webp 820w",
};
const balloonImg = picture("service-balloon");
const wideImg = picture("hero");

const promises = [
  { title: "Set up for you", desc: "Delivery, setup and breakdown come with every package." },
  { title: "Made to match", desc: "A color palette built around your event, not a stock kit." },
  { title: "Silk that lasts", desc: "Premium silk florals that stay perfect from first photo to last dance." },
];

const Index = () => {
  useSEO({
    title: "Arch & Petal Co. | Flower Walls, Arches & Balloon Backdrops | Bay Area & Sacramento",
    description:
      "Flower walls, floral arches and balloon backdrops, delivered and set up for you in the Bay Area and Sacramento. Packages from $600. Now booking 2027 events.",
  });

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Arch & Petal Co.",
            description:
              "Boutique event styling company specializing in flower walls, floral arches, balloon backdrops, and custom event design.",
            url: SITE_URL,
            address: { "@type": "PostalAddress", addressLocality: "San Francisco", addressRegion: "CA", addressCountry: "US" },
            areaServed: ["San Francisco", "Sacramento", "Oakland", "San Jose"].map((name) => ({ "@type": "City", name })),
            priceRange: "$$",
            sameAs: [INSTAGRAM_URL],
            image: `${SITE_URL}/og-image.jpg`,
          }),
        }}
      />
      <Navbar />

      <main>
        {/* Hero */}
        <section className="bg-brand-warm-white pt-28 pb-16 md:pt-36 md:pb-24 px-6 overflow-hidden">
          <div className="max-w-6xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16 items-center">
            <div className="text-center md:text-left">
              <p className="font-body text-[12px] uppercase tracking-[3px] text-brand-bronze mb-5">Bay Area & Sacramento</p>
              <h1 className="font-heading font-normal text-[2.6rem] leading-[1.08] sm:text-5xl lg:text-[4.1rem] text-brand-onyx text-balance">
                Flower walls, arches and balloon backdrops, set up for you.
              </h1>
              <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mt-6 max-w-md mx-auto md:mx-0">
                Packages from $600, with delivery, setup and breakdown. You show up and enjoy the party.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-9 justify-center md:justify-start">
                <Button asChild size="lg">
                  <Link to="/contact">Get a quote</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/pricing">See pricing</Link>
                </Button>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[380px] md:max-w-none">
              <div className="aspect-[4/5] overflow-hidden rounded-t-full">
                <Photo photo={archImg} alt="Round arch covered in ivory and blush roses over a garden aisle" sizes="(min-width: 1200px) 490px, (min-width: 768px) 40vw, (min-width: 428px) 380px, 88vw" width={820} height={1025} priority className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-4 md:-left-12 w-[38%] aspect-[4/5] overflow-hidden rounded-t-full border-[6px] border-brand-warm-white">
                <Photo photo={balloonImg} alt="Cream and tan balloon garland arch" sizes="180px" width={960} height={960} priority className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* What comes with it */}
        <section className="bg-white px-6 py-14 md:py-16 border-b border-brand-beige/60">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 md:gap-12">
            {promises.map((p) => (
              <div key={p.title} className="text-center md:text-left">
                <h2 className="font-heading text-2xl text-brand-onyx mb-2">{p.title}</h2>
                <p className="font-body text-[15px] text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="bg-white py-20 md:py-28 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="font-heading text-4xl md:text-5xl text-brand-onyx">What we create</h2>
              <p className="font-body text-base text-muted-foreground mt-4">Every starting price, right up front.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {services.map((s) => (
                <ScrollReveal key={s.slug}>
                  <Link to={`/services#${s.slug}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden">
                      <Photo photo={s.img} alt={`${s.name} example`} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw" width={960} height={720} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="flex items-baseline justify-between gap-4 mt-5">
                      <h3 className="font-heading text-2xl text-brand-onyx group-hover:text-brand-bronze transition-colors">{s.name}</h3>
                      <p className="font-body text-sm text-brand-bronze whitespace-nowrap">from {s.price}</p>
                    </div>
                    <p className="font-body text-[15px] text-muted-foreground leading-relaxed mt-2">{s.short}</p>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="bg-brand-ivory py-20 md:py-28 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="font-heading text-4xl md:text-5xl text-brand-onyx">Three ways to start</h2>
              <p className="font-body text-base text-muted-foreground mt-4">Each one can be adjusted to your colors, venue and guest count.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((p) => (
                <Link
                  key={p.name}
                  to="/pricing#packages"
                  className={`group block bg-white p-8 text-center border transition-colors hover:border-brand-bronze ${p.popular ? "border-brand-bronze" : "border-brand-beige"}`}
                >
                  <h3 className="font-heading text-3xl text-brand-onyx">{p.name}</h3>
                  <p className="font-body text-[15px] text-muted-foreground mt-2">{p.best}</p>
                  <p className="font-heading text-5xl text-brand-onyx mt-6">{p.price}</p>
                  <p className="font-body text-sm text-muted-foreground mt-1">starting price</p>
                  <p className="font-body text-sm text-brand-bronze underline underline-offset-4 mt-6">See what is included</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-white py-20 md:py-28 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <ScrollReveal>
              <div className="aspect-[4/3] md:aspect-[4/5] overflow-hidden">
                <Photo photo={wideImg} alt="White and blush flower wall in a bright event space" sizes="(min-width: 768px) 45vw, 90vw" width={960} height={640} className="w-full h-full object-cover" />
              </div>
            </ScrollReveal>
            <div>
              <h2 className="font-heading text-4xl md:text-5xl text-brand-onyx mb-10">How it works</h2>
              <ol className="space-y-8">
                {steps.map((s, i) => (
                  <li key={s.num} className="grid grid-cols-[2.5rem_1fr] gap-4">
                    <span aria-hidden className="font-heading text-3xl leading-none text-brand-bronze">{i + 1}</span>
                    <div>
                      <h3 className="font-heading text-2xl leading-none text-brand-onyx mb-2">{s.title}</h3>
                      <p className="font-body text-[15px] text-muted-foreground leading-relaxed">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Client words, shown only when there are confirmed ones */}
        {testimonials.length > 0 && (
          <section className="bg-brand-ivory py-20 md:py-28 px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="font-heading text-4xl md:text-5xl text-brand-onyx text-center mb-14">From our clients</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((t) => (
                  <figure key={t.name + t.event} className="bg-white border border-brand-beige p-8">
                    <blockquote className="font-body text-[15px] text-brand-onyx leading-relaxed">"{t.quote}"</blockquote>
                    <figcaption className="font-body text-sm text-muted-foreground mt-5">
                      {t.name}, {t.event}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="bg-brand-warm-white py-20 md:py-28 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-4xl md:text-5xl text-brand-onyx mb-4 text-balance">Tell us about your event</h2>
            <p className="font-body text-base text-muted-foreground mb-9">{BOOKING_LINE}.</p>
            <Button asChild size="lg">
              <Link to="/contact">Get a quote</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
