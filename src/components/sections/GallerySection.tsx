import Photo from "@/components/Photo";
import Section from "@/components/Section";
import { personalData } from "@/data/personal";

/** Shows four photos at one size, so none competes with the others. */
export default function GallerySection() {
  const { telkom, campus, lake, staircase } = personalData.photos;

  return (
    <Section id="gallery" title="Gallery">
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-5">
        {[telkom, campus, lake, staircase].map((photo) => (
          <Photo key={photo.src} photo={photo} ratio="aspect-[3/4] rounded-md" sizes="(min-width: 768px) 24vw, 48vw" />
        ))}
      </div>
    </Section>
  );
}
