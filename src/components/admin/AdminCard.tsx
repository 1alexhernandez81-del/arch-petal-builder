import type { ReactNode } from "react";
import { PrimaryWordmark } from "@/components/Logo";

/** Shared frame for the sign-in and password pages. */
const AdminCard = ({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) => (
  <main className="min-h-screen bg-brand-warm-white flex flex-col items-center justify-center px-5 py-12">
    <PrimaryWordmark className="w-52 mb-8" />
    <div className="w-full max-w-md bg-white border border-brand-beige p-7 sm:p-10">
      <h1 className="font-heading text-4xl text-brand-onyx">{title}</h1>
      {intro && <p className="font-body text-[15px] text-muted-foreground leading-relaxed mt-2">{intro}</p>}
      <div className="mt-7">{children}</div>
    </div>
  </main>
);

export const adminLabel = "block font-body font-medium text-sm text-brand-onyx mb-2";
export const adminField =
  "w-full bg-white border border-brand-taupe/70 font-body text-base text-brand-onyx px-4 py-3 focus:outline-none focus:border-brand-bronze focus:ring-1 focus:ring-brand-bronze";

export default AdminCard;
