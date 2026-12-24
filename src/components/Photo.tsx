import type { Picture } from "@/lib/images";

interface PhotoProps {
  photo: Picture;
  alt: string;
  /** How wide the photo is on screen, so the browser can choose a size. */
  sizes: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}

const Photo = ({ photo, alt, sizes, width, height, className, priority = false }: PhotoProps) => (
  <img
    src={photo.src}
    srcSet={photo.srcSet}
    sizes={sizes}
    alt={alt}
    width={width}
    height={height}
    loading={priority ? "eager" : "lazy"}
    decoding="async"
    {...(priority ? { fetchpriority: "high" } : {})}
    className={className}
  />
);

export default Photo;
