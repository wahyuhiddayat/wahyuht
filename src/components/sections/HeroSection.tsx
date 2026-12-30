import PhotoCollage, { type PhotoPlace } from "@/components/PhotoCollage";
import { personalData } from "@/data/personal";
import { openingPhotos } from "@/data/photos";

const PLACES: PhotoPlace[] = [
  { ratio: "aspect-[7/5]", className: "xl:left-0 xl:top-0 xl:w-[17.5rem]" },
  { ratio: "aspect-[5/4]", className: "xl:left-0 xl:top-[17rem] xl:w-[17.5rem]" },
  { ratio: "aspect-[4/5]", className: "xl:left-[19.5rem] xl:top-[1.5rem] xl:w-[24rem]" },
  { ratio: "aspect-[4/7]", className: "w-3/4 xl:left-[45.5rem] xl:top-0 xl:w-[11rem]" },
];

/** Greets the visitor in a few plain sentences beside a handful of photos, short enough that Experience starts on the first screen. */
export default function HeroSection() {
  const { greeting, intro, email, socials } = personalData;

  return (
    <section id="home" className="scroll-mt-20 pt-6 lg:pt-10 xl:grid xl:grid-cols-12 xl:gap-x-8">
      <div className="max-w-[34rem] xl:col-span-3">
        <h1>{greeting}</h1>
        <div className="mt-4 space-y-3">
          {intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-5">
          {[{ label: "Email", url: `mailto:${email}` }, ...socials.slice(0, 2)].map(({ label, url }) => (
            <li key={label}>
              <a href={url} className="text-link inline-block py-1">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-10 xl:col-span-9 xl:mt-0">
        <PhotoCollage photos={openingPhotos} places={PLACES} height="xl:h-[33.5rem]" />
      </div>
    </section>
  );
}
