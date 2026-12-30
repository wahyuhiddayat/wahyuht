/** A casual photo with a short caption. */
export interface Photo {
  src: string;
  alt: string;
  caption: string;
}

/** The few photos beside the introduction. */
export const openingPhotos: Photo[] = [
  { src: "/images/photos/cafe.webp", alt: "Wahyu at a coffee shop table, looking out of the window", caption: "kinda like this one" },
  { src: "/images/photos/rainy-ride.webp", alt: "Rain on a windshield in evening traffic, seen from the back seat", caption: "a rainy night in Jakarta" },
  { src: "/images/photos/graduation-dark-hall.webp", alt: "Wahyu in a graduation stole sitting on a curved sculpture in a dark hall", caption: "found some good light" },
  { src: "/images/photos/almost-everyone.webp", alt: "A flash photo of Wahyu, half out of frame, with three teammates from Telkom", caption: "my team at Telkom" },
];

/** The rest, shown at the end of the page. */
export const cameraRoll: { title: string; photos: Photo[] } = {
  title: "my camera roll",
  photos: [
    { src: "/images/photos/jakarta-sunset.webp", alt: "A motorbike on a Jakarta road between towers at sunset", caption: "5pm in Jakarta" },
    { src: "/images/photos/cap.webp", alt: "Wahyu taking a selfie in a black cap", caption: "really like this cap" },
    { src: "/images/photos/thesis-defense-slide.webp", alt: "Wahyu and three lecturers beside a screen showing the thesis title", caption: "thesis defense" },
    { src: "/images/photos/friends-in-white.webp", alt: "Wahyu and two friends in white shirts on a garden bench with gift bags", caption: "all in white" },
  ],
};
