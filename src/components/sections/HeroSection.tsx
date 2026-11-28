import Image from "next/image";
import { personalData } from "@/data/personal";

/** Introduces Wahyu: name, status, and a short sequence of photographs. */
export default function HeroSection() {
  return (
    <section id="home" className="border-b border-hairline scroll-mt-16 pt-10 pb-12 lg:pt-16 lg:pb-16">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <h1 className="text-display mb-6">{personalData.greeting}</h1>

          <p className="text-xl sm:text-2xl text-ink/80 leading-snug max-w-[34ch] text-balance">
            {personalData.tagline}
          </p>

          <p className="mt-5 max-w-lg text-muted leading-relaxed">
            {personalData.casualNote}
          </p>
        </div>

        <div className="lg:col-span-4 lg:text-right space-y-1">
          <a
            href="#contact"
            className="min-h-11 text-sm font-medium text-ink inline-flex items-center gap-2 lg:justify-end hover:text-accent transition-colors"
          >
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent" />
            {personalData.availability}
          </a>
          <p className="text-meta">{personalData.location} (GMT+7)</p>
        </div>
      </div>

      <div className="mt-12 lg:mt-16">
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3 lg:gap-4">
          {personalData.heroPhotos.map((photo) => {
            const isWide = photo.width > photo.height;
            return (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes={isWide ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 768px) 20vw, 33vw"}
                priority
                quality={75}
                className={
                  isWide
                    ? "col-span-3 order-last aspect-[4/3] md:col-span-2 md:order-none md:aspect-auto w-full h-full object-cover"
                    : "aspect-[2/3] w-full h-full object-cover"
                }
              />
            );
          })}
        </div>
        <a
          href="#gallery"
          className="mt-3 text-link"
        >
          More photos <span aria-hidden="true" className="text-accent">&darr;</span>
        </a>
      </div>
    </section>
  );
}
