import Photo from "@/components/Photo";
import { personalData } from "@/data/personal";

/** Greets the visitor beside one photo, with the text spanning the photo's height; the greeting comes first on small screens. */
export default function HeroSection() {
  return (
    <section id="home" className="columns scroll-mt-16 gap-y-12 py-12 sm:grid-cols-3 lg:py-20">
      <div className="flex flex-col justify-between gap-10 sm:order-last sm:col-span-2">
        <div>
          <h1>{personalData.greeting}</h1>
          <p className="mt-6 text-lg text-ink/80 lg:text-2xl lg:leading-normal">{personalData.tagline}</p>
          <p className="mt-4 text-muted lg:text-lg">{personalData.casualNote}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href="#contact" className="button-solid">
            Get in touch
          </a>
          <p className="text-sm text-muted">{personalData.location}</p>
        </div>
      </div>
      <Photo
        photo={personalData.photos.cafe}
        ratio="aspect-square sm:aspect-[5/7] lg:aspect-square"
        sizes="(min-width: 2400px) 480px, (min-width: 1920px) 432px, (min-width: 1280px) 384px, (min-width: 640px) 31vw, 100vw"
        priority
      />
    </section>
  );
}
