import Image from "next/image";

export type PhotoDetails = { src: string; alt: string; caption?: string };

type PhotoProps = {
  photo: PhotoDetails;
  /** The `sizes` hint for the rendered width. */
  sizes: string;
  /** Tailwind aspect class; photos in one set share a ratio. */
  ratio?: string;
  priority?: boolean;
};

/** Shows one photo cropped to a shared ratio, with its caption underneath when it has one. */
export default function Photo({ photo, sizes, ratio = "aspect-video", priority = false }: PhotoProps) {
  return (
    <figure>
      <div className={`relative overflow-hidden bg-hairline ${ratio}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} quality={75} className="object-cover" />
      </div>
      {photo.caption && <figcaption className="mt-2 text-sm text-muted">{photo.caption}</figcaption>}
    </figure>
  );
}
