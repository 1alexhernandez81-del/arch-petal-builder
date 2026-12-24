const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });

export interface Picture {
  src: string;
  srcSet: string;
}

/** Two sizes of every photo, so phones download the small one. */
export const picture = (name: string): Picture => {
  const small = files[`../assets/img/${name}-480.webp`];
  const large = files[`../assets/img/${name}-960.webp`];
  if (!small || !large) throw new Error(`Missing photo: ${name}`);
  return { src: large, srcSet: `${small} 480w, ${large} 960w` };
};
