// Illustrates docs/images.md. In a site: src/components/HeroPicture.tsx
// The largest image of the first screen: hand-written srcset, high priority, never faded in.
import { imageSrc, imageSrcSet, type Photo } from "@/lib/images";

type HeroPictureProps = {
  photo: Photo;
  alt: string;
  sizes: string; // the width the photo is DRAWN at, which depends on the layout
  className?: string;
};

export function HeroPicture({ photo, alt, sizes, className }: HeroPictureProps) {
  return (
    <picture>
      {photo.portrait && (
        <source
          media={photo.portrait.media}
          srcSet={imageSrc(photo.portrait.file, photo.portrait.width)}
        />
      )}
      {/* A plain <img>: with images.unoptimized, next/image writes no srcset */}
      <img
        className={className}
        src={imageSrc(photo.file, photo.width)}
        srcSet={imageSrcSet(photo.file, photo.widths)}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        fetchPriority="high"
      />
    </picture>
  );
}
