import Image from "next/image";
import { personalData } from "@/data/personal";
import { sectionIntros } from "@/data/sections";

/** Shows the wider photo collection as a strip the visitor scrolls at their own pace. */
export default function GallerySection() {
  const photos = personalData.galleryPhotos;

  return (
    <section id="gallery" className="section">
      <h2 className="split-headline max-w-xl mb-10 lg:mb-14">{sectionIntros.gallery.headline}</h2>

      <ul className="gallery-strip" aria-label="Photos">
        {photos.map((photo) => (
          <li key={photo.src} className="gallery-item">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 480px, 280px"
              quality={82}
              className="block h-56 sm:h-72 lg:h-80 w-auto border border-hairline"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
