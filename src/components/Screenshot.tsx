import Image from "next/image";

export type ScreenshotProps = {
  src: string;
  alt: string;
  caption?: string;
  /** Tailwind aspect class; a flatter shape than the file crops from the bottom. */
  aspect: string;
  /** Rendered widths, as in the `sizes` attribute. */
  sizes: string;
  /** Loads the image early; only for one in the first screen. */
  priority?: boolean;
};

/** Frames a screenshot of a project's interface, with an optional caption. */
export default function Screenshot({ src, alt, caption, aspect, sizes, priority }: ScreenshotProps) {
  return (
    <figure>
      <div className={`relative overflow-hidden rounded-md border border-ink/20 ${aspect}`}>
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />
      </div>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
