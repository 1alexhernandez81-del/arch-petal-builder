import { Link } from "react-router-dom";
import { CircleMonogram } from "./Logo";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

const links = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const Footer = () => (
  <footer className="bg-brand-onyx py-16 md:py-20 px-6">
    <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
      <CircleMonogram className="w-16 h-16" fill="#FFFFFF" />
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
        {links.map((l) => (
          <Link key={l.href} to={l.href} className="font-body text-[12px] uppercase tracking-[2px] text-white/75 hover:text-white transition-colors">
            {l.label}
          </Link>
        ))}
      </nav>
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="font-body text-sm text-white/75 hover:text-white transition-colors underline underline-offset-4 decoration-white/30">
        {INSTAGRAM_HANDLE} on Instagram
      </a>
      <div className="flex flex-col gap-1 text-white/60 font-body text-[12px] tracking-[1px]">
        <span>Serving the Bay Area & Sacramento</span>
        <span>© {new Date().getFullYear()} Arch & Petal Co. All rights reserved.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
