import Image from "next/image";

type OrganizationLogoProps = {
  src: string;
  alt: string;
};

/** Shows an organization's logo, or keeps its column empty when no logo file is set. */
export default function OrganizationLogo({ src, alt }: OrganizationLogoProps) {
  if (!src) return <div className="w-12 h-10 shrink-0" aria-hidden="true" />;

  // Wide wordmarks on a white background get a white tile so they read in dark mode.
  const needsWhiteBacking = src === "/images/logos/badr-interactive.png" || src === "/images/logos/goto.jpeg";

  return (
    <div className="w-12 h-10 shrink-0 flex items-center">
      <div className={`relative w-10 h-10 ${needsWhiteBacking ? "bg-white" : ""}`}>
        {needsWhiteBacking ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-9 h-6">
              <Image src={src} alt={alt} fill sizes="36px" className="object-contain" />
            </div>
          </div>
        ) : (
          <Image src={src} alt={alt} fill sizes="40px" className="object-contain" />
        )}
      </div>
    </div>
  );
}
