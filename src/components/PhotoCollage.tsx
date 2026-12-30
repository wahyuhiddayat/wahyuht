import Snapshot from "@/components/Snapshot";
import type { Photo } from "@/data/photos";

/** Crop of a photo and where it sits: a width for the narrow columns, then the exact place on wide screens. */
export type PhotoPlace = { ratio: string; className: string };

type PhotoCollageProps = {
  photos: Photo[];
  /** One place per photo, in the same order. Keep left edges and widths on the page's twelve columns (4.5rem wide, 2rem apart). */
  places: PhotoPlace[];
  /** Tailwind height on wide screens, where the photos are placed by hand. */
  height: string;
};

/** Places photos by hand on wide screens and lets them flow in two or three columns on narrower ones. */
export default function PhotoCollage({ photos, places, height }: PhotoCollageProps) {
  return (
    <div className={`columns-2 gap-6 sm:columns-3 sm:gap-8 xl:relative xl:columns-auto ${height}`}>
      {photos.map((photo, position) => (
        <Snapshot
          key={photo.src}
          photo={photo}
          ratio={places[position].ratio}
          className={`mb-8 xl:absolute xl:mb-0 ${places[position].className}`}
        />
      ))}
    </div>
  );
}
