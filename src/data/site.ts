import { picture, type Picture } from "@/lib/images";
const flowerWallImg = picture("flower-wall");
const floralArchImg = picture("floral-arch");
const balloonImg = picture("balloon-backdrop");
const drapedImg = picture("draped-backdrop");
const stylingImg = picture("event-styling");
const fullDesignImg = picture("full-design");

export const SITE_URL = "https://www.archandpetal.com";
export const INSTAGRAM_URL = "https://instagram.com/archandpetal";
export const INSTAGRAM_HANDLE = "@archandpetal";

/** The one line that carries a year. Change it here and it changes on every page. */
export const BOOKING_LINE = "Now booking 2027 events in the Bay Area and Sacramento";

export interface Service {
  slug: string;
  name: string;
  short: string;
  desc: string;
  img: Picture;
  price: string;
}

/** Starting prices live here once, so the homepage and Services page can never disagree. */
export const services: Service[] = [
  {
    slug: "flower-walls",
    name: "Flower Walls",
    short: "Full silk flower walls that turn any room into the photo everyone wants.",
    desc: "Our signature flower walls are meticulously crafted to create a breathtaking focal point for any event. From lush romantic blooms to modern minimalist arrangements, each wall is designed to complement your event's aesthetic perfectly. We work with premium silk and preserved florals to ensure every petal looks flawless throughout your celebration.",
    img: flowerWallImg,
    price: "$550",
  },
  {
    slug: "floral-arches",
    name: "Floral Arches",
    short: "Arches in silk florals for ceremonies, proposals and entrances.",
    desc: "Frame your most meaningful moments with one of our stunning floral arch installations. Whether it's a wedding ceremony, proposal backdrop, or event entrance, our arches combine structural elegance with botanical artistry. Available in half-moon, circular, triangular, and custom shapes to match your vision.",
    img: floralArchImg,
    price: "$700",
  },
  {
    slug: "balloon-backdrops",
    name: "Balloon Backdrops",
    short: "Organic balloon garlands and walls, matched to your colors.",
    desc: "Elevated balloon artistry that goes far beyond the ordinary. Our sculptural balloon installations feature organic compositions, color-matched palettes, and modern design sensibility. Perfect for birthdays, baby showers, brand activations, and milestone celebrations that deserve a showstopping backdrop.",
    img: balloonImg,
    price: "$600",
  },
  {
    slug: "draped-backdrops",
    name: "Draped Backdrops",
    short: "Soft fabric layers with greenery, florals or lighting.",
    desc: "Flowing fabric installations that add romance, depth, and movement to any space. Our draped backdrops use premium fabrics in custom colors, layered with greenery, florals, or lighting to create an ethereal atmosphere. Ideal for ceremonies, sweetheart tables, and photo opportunities.",
    img: drapedImg,
    price: "$600",
  },
  {
    slug: "custom-event-styling",
    name: "Custom Event Styling",
    short: "Signage, welcome areas and accent pieces that match.",
    desc: "Every celebration is unique, and our custom styling packages are designed to bring your personal vision to life. From concept development to on-site installation, we handle every detail, including centerpieces, signage, and welcome areas, for a cohesive and elevated look throughout.",
    img: stylingImg,
    price: "$1,200",
  },
  {
    slug: "full-event-design",
    name: "Full Event Design",
    short: "One design direction from first idea to the last candle.",
    desc: "Our comprehensive event design service covers everything from the initial creative direction to full day-of installation and styling. We collaborate closely with you and your vendors to create a seamless, magazine-worthy experience that reflects your story and style from first glance to last dance.",
    img: fullDesignImg,
    price: "$4,000",
  },
];

export interface Package {
  name: string;
  price: string;
  best: string;
  popular: boolean;
  features: string[];
}

export const packages: Package[] = [
  {
    name: "Petite",
    price: "$700",
    best: "Intimate gatherings",
    popular: false,
    features: [
      "1 styled arch (draping, balloons, or silk florals)",
      "Custom welcome or name sign",
      "Custom color palette consultation",
      "Delivery and professional setup",
      "Day-of breakdown and pickup",
      "Ideal for intimate gatherings",
    ],
  },
  {
    name: "Classic",
    price: "$1,200",
    best: "Showers and birthdays",
    popular: true,
    features: [
      "1 fully styled arch",
      "2 accent pieces (balloon garlands, a small backdrop, or table styling)",
      "Custom welcome or name sign",
      "Custom color palette consultation",
      "Design preview before your event",
      "Delivery, professional setup, and breakdown",
      "Perfect for baby showers, birthdays, and bridal showers",
    ],
  },
  {
    name: "Luxe",
    price: "$2,200",
    best: "Larger parties, proposals and brands",
    popular: false,
    features: [
      "2 styled arches plus a silk flower wall",
      "2 accent pieces (balloon garlands, a small backdrop, or table styling)",
      "Custom welcome or name sign",
      "Full design consultation with mood board",
      "Design preview and revisions",
      "Delivery, professional setup, and breakdown",
      "Ideal for milestone parties, proposals, and brand activations",
    ],
  },
];

export const steps = [
  { num: "01", title: "Inquire", desc: "Send your event date, city and vision through our contact form or Instagram." },
  { num: "02", title: "Design", desc: "We create a custom proposal with a color palette and styling plan tailored to your event." },
  { num: "03", title: "Confirm", desc: "Review your design, finalize details, and secure your date with a 50% deposit." },
  { num: "04", title: "Celebrate", desc: "We handle delivery, setup, and breakdown. You just show up and enjoy." },
];
