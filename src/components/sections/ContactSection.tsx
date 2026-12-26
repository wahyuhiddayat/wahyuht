import Image from "next/image";
import { personalData } from "@/data/personal";

/** Closes the page on a panel in the wood color of the graduation photo beside it, the same in both themes. */
export default function ContactSection() {
  const { photos, email, contact } = personalData;

  return (
    <section
      id="contact"
      className="mb-6 mt-20 grid scroll-mt-20 overflow-hidden rounded-md bg-[#dcb287] text-[#1c1917] md:grid-cols-2 lg:mb-8 lg:mt-28"
    >
      <div className="flex flex-col justify-center gap-5 p-6 py-10 md:p-10 lg:p-14">
        <h2 className="text-inherit">Contact</h2>
        <p className="text-lg">{contact.description}</p>
        <p className="text-xl font-semibold lg:text-2xl">
          <a href={`mailto:${email}`} className="break-all underline decoration-[#1c1917]/40 underline-offset-4 hover:decoration-[#1c1917]">
            {email}
          </a>
        </p>
      </div>
      <div className="relative aspect-[3/2] md:aspect-auto md:min-h-[26rem]">
        <Image
          src={photos.graduation.src}
          alt={photos.graduation.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[45%_50%]"
        />
      </div>
    </section>
  );
}
