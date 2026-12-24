import Photo from "@/components/Photo";
import { picture } from "@/lib/images";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
const flowerWallImg = picture("flower-wall");
const floralArchImg = picture("floral-arch");
const balloonImg = picture("balloon-backdrop");
const drapedImg = picture("draped-backdrop");
const stylingImg = picture("event-styling");
const fullDesignImg = picture("full-design");
const gFlower1 = picture("gallery-flower-1");
const gFlower2 = picture("gallery-flower-2");
const gFlower3 = picture("gallery-flower-3");
const gArch1 = picture("gallery-arch-1");
const gArch2 = picture("gallery-arch-2");
const gArch3 = picture("gallery-arch-3");
const gBackdrop1 = picture("gallery-backdrop-1");
const gBackdrop2 = picture("gallery-backdrop-2");
const gBackdrop3 = picture("gallery-backdrop-3");
const gEvent1 = picture("gallery-event-1");
const gEvent2 = picture("gallery-event-2");

const categories = ["All", "Flower Walls", "Arches", "Backdrops", "Events"];

const galleryItems = [
  { id: 1, category: "Flower Walls", img: flowerWallImg, label: "Blush & White Rose Wall" },
  { id: 2, category: "Flower Walls", img: gFlower1, label: "Ivory Peony Close-Up" },
  { id: 3, category: "Flower Walls", img: gFlower2, label: "Garden Rose Backdrop" },
  { id: 4, category: "Flower Walls", img: gFlower3, label: "Sweetheart Rose Wall" },
  { id: 5, category: "Arches", img: floralArchImg, label: "Classic Ceremony Arch" },
  { id: 6, category: "Arches", img: gArch1, label: "Modern Triangular Arch" },
  { id: 7, category: "Arches", img: gArch2, label: "Sunset Floral Arch" },
  { id: 8, category: "Arches", img: gArch3, label: "Draped Garden Arch" },
  { id: 9, category: "Backdrops", img: balloonImg, label: "Blush Balloon Installation" },
  { id: 10, category: "Backdrops", img: gBackdrop1, label: "Nude & Chrome Balloon Wall" },
  { id: 11, category: "Backdrops", img: gBackdrop2, label: "Pastel Welcome Backdrop" },
  { id: 12, category: "Backdrops", img: drapedImg, label: "Sheer Draped Backdrop" },
  { id: 13, category: "Backdrops", img: gBackdrop3, label: "Dessert Table Backdrop" },
  { id: 14, category: "Events", img: stylingImg, label: "Styled Baby Shower" },
  { id: 15, category: "Events", img: fullDesignImg, label: "Grand Reception Design" },
  { id: 16, category: "Events", img: gEvent1, label: "Intimate Bridal Celebration" },
  { id: 17, category: "Events", img: gEvent2, label: "First Birthday Setup" },
];

const aspectRatios = ["3/4", "4/3", "1/1", "4/5", "3/4", "1/1", "4/3", "3/4", "1/1", "4/5", "3/4", "4/3", "1/1", "3/4", "4/3", "4/5", "1/1", "3/4"];

const GalleryPage = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  useSEO({
    title: "Gallery | Arch & Petal Co.",
    description: "Flower wall, floral arch, balloon backdrop and event styling looks we can create across the San Francisco Bay Area and Sacramento.",
  });

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const filtered = filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter);
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>

      <section className="bg-brand-warm-white pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-brand-onyx mb-4">Gallery</h1>
            <p className="font-body text-base text-muted-foreground">Looks we can create for you</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`font-body text-sm px-4 py-2.5 transition-all duration-300 border ${
                  filter === c
                    ? "border-brand-bronze text-brand-bronze"
                    : "border-transparent text-muted-foreground hover:text-brand-onyx"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item) => (
              <ScrollReveal key={item.id}>
                <button
                  type="button"
                  aria-label={`View larger: ${item.label}`}
                  className="relative group block w-full text-left cursor-pointer break-inside-avoid overflow-hidden"
                  onClick={() => setLightbox(item.id)}
                >
                  <div
                    className="overflow-hidden"
                    style={{ aspectRatio: aspectRatios[(item.id - 1) % aspectRatios.length] }}
                  >
                    <Photo photo={item.img} alt={item.label} sizes="(min-width: 1024px) 370px, (min-width: 640px) 45vw, 90vw" width={960} height={960} priority={item.id === 1} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="absolute inset-0 bg-brand-onyx/0 group-hover:bg-brand-onyx/30 transition-all duration-500 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
                    <span className="font-body text-sm text-white">{item.label}</span>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-warm-white py-20 px-6 text-center">
        <h2 className="font-heading text-4xl text-brand-onyx mb-4">See something close to yours?</h2>
        <p className="font-body text-base text-muted-foreground mb-8">Tell us which look you like and we will price it in your colors.</p>
        <Button asChild size="lg">
          <Link to="/contact">Get a quote</Link>
        </Button>
      </section>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-brand-onyx/80 flex items-center justify-center p-6 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <div role="dialog" aria-modal="true" aria-label="Larger photo" className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const item = galleryItems.find((g) => g.id === lightbox);
              if (!item) return null;
              return (
                <img src={item.img.src} alt={item.label} className="w-full object-contain max-h-[80vh]" />
              );
            })()}
            <button
              autoFocus
              onClick={() => setLightbox(null)}
              className="mt-4 mx-auto block font-body text-sm px-4 py-2 text-white/85 hover:text-white transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
      </main>

      <Footer />
    </div>
  );
};

export default GalleryPage;
