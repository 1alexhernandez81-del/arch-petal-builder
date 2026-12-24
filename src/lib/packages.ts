import { packages } from "@/data/site";

/** The lowest a la carte price on the Pricing page. */
const A_LA_CARTE_FROM = "$250";

export const A_LA_CARTE = "A la carte";

/** What a customer can pick on the contact form. Package names and prices come from the Pricing page. */
export const PACKAGE_CHOICES: { value: string; from: string; label: string }[] = [
  ...packages.map((p) => ({ value: p.name, from: p.price, label: `${p.name} package, from ${p.price}` })),
  { value: A_LA_CARTE, from: A_LA_CARTE_FROM, label: `A la carte rental (one piece), from ${A_LA_CARTE_FROM}` },
];

export const isPackage = (v: string) => PACKAGE_CHOICES.some((p) => p.value === v);

/** "Classic, from $1,000". Empty for inquiries sent before the package question existed. */
export const opportunity = (pkg: string | null) => {
  const found = PACKAGE_CHOICES.find((p) => p.value === pkg);
  return found ? `${found.value}, from ${found.from}` : (pkg ?? "");
};
