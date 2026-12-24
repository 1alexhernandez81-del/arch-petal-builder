import Photo from "@/components/Photo";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { services } from "@/data/site";

const ServicesPage = () => {
  useSEO({
    title: "Event Styling Services | Arch & Petal Co.",
    description: "Flower walls, floral arches, balloon backdrops, draped installations, and full event design. Pieces from $450 and packages from $700 in the Bay Area and Sacramento.",
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>

      <section className="bg-brand-warm-white pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-brand-onyx mb-4">Event styling services in the Bay Area and Sacramento</h1>
            <p className="font-body text-sm text-muted-foreground">What each piece is, and where the price starts.</p>
          </ScrollReveal>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={`scroll-mt-20 ${i % 2 === 0 ? "bg-white" : "bg-brand-ivory"} py-16 md:py-24 px-6`}>
          <div className={`max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center ${i % 2 !== 0 ? "md:[direction:rtl]" : ""}`}>
            <ScrollReveal className={i % 2 !== 0 ? "md:[direction:ltr]" : ""}>
              <div className="aspect-[4/3] md:aspect-[4/5] overflow-hidden">
                <Photo photo={s.img} alt={`${s.name} installation`} sizes="(min-width: 768px) 45vw, 90vw" width={960} height={720} priority={i === 0} className="w-full h-full object-cover" />
              </div>
            </ScrollReveal>
            <ScrollReveal className={i % 2 !== 0 ? "md:[direction:ltr]" : ""}>
              <div>
                <h2 className="font-heading text-3xl md:text-4xl text-brand-onyx mb-5">{s.name}</h2>
                <p className="font-body text-base text-muted-foreground leading-[1.75] mb-6">{s.desc}</p>
                <p className="font-body text-lg text-brand-bronze mb-8">Starting at {s.price}</p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/contact">Get a quote</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>
      ))}

      <section className="bg-brand-warm-white py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl text-brand-onyx mb-4">Not sure which one you need?</h2>
            <p className="font-body text-sm text-muted-foreground mb-10">Tell us about the event and we will suggest a setup and a price.</p>
            <Button asChild size="lg">
              <Link to="/contact">Get a quote</Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;
