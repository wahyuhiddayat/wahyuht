import Image from "next/image";
import { personalData } from "@/data/personal";

/** Offers the three quickest ways to reach Wahyu, in white because they sit on the photo. */
function HeroActions() {
  const profiles = personalData.socials.filter(({ label }) => label === "LinkedIn" || label === "GitHub");

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      <a href="#contact" className="button border-white bg-white text-[#1c1917] hover:bg-white/85">
        Get in touch
      </a>
      {profiles.map(({ label, url }) => (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 text-white underline decoration-white/50 underline-offset-4 hover:decoration-white"
        >
          {label}
        </a>
      ))}
    </div>
  );
}

/** Opens on one large photo: the greeting sits over its dark side, or under it on phones. */
export default function HeroSection() {
  const { photos, greeting, tagline } = personalData;

  return (
    <section
      id="home"
      className="relative mt-4 scroll-mt-20 overflow-hidden rounded-md bg-[#2a130a] text-white md:flex md:min-h-[min(40rem,80vh)] md:items-end"
    >
      {/* Wider than the panel on large screens, which moves Wahyu right and clear of the text */}
      <div className="relative aspect-square md:absolute md:inset-y-0 md:left-0 md:aspect-auto md:w-[132%]">
        <Image
          src={photos.faculty.src}
          alt={photos.faculty.alt}
          fill
          priority
          sizes="(min-width: 1280px) 1600px, 150vw"
          className="object-cover object-[55%_50%] md:object-[0_62%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[linear-gradient(90deg,#160a05e6,#160a05b8_40%,transparent_66%)] md:block"
      />
      <div className="relative p-6 md:w-[52%] md:p-10 lg:p-14">
        <h1 className="text-inherit md:text-4xl lg:text-6xl">{greeting}</h1>
        <p className="mb-8 mt-5 text-lg lg:text-xl lg:leading-relaxed">{tagline}</p>
        <HeroActions />
      </div>
    </section>
  );
}
