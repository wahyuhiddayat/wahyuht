"use client";

import Image from "next/image";
import { useState } from "react";
import { createPortal } from "react-dom";
import type { Photo } from "@/data/photos";

type SnapshotProps = {
  photo: Photo;
  /** Tailwind aspect ratio of the crop on the page; the opened photo is never cropped. */
  ratio: string;
  /** Outlines the picture, keeps its top when cropped, and loads it at article width. */
  isScreenshot?: boolean;
  /** Loads the picture right away, for the one that opens a page. */
  isOpening?: boolean;
  className?: string;
};

/** Shows a photo with its caption under it, and opens the whole photo when pressed. */
export default function Snapshot({ photo, ratio, isScreenshot, isOpening, className = "" }: SnapshotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { src, alt, caption } = photo;

  return (
    <figure className={`break-inside-avoid text-sm leading-snug ${className}`}>
      <button
        type="button"
        aria-label={`Open photo: ${caption}`}
        onClick={() => setIsOpen(true)}
        className={`relative block w-full cursor-zoom-in overflow-hidden bg-hairline outline-offset-4 ${isScreenshot ? "border border-hairline" : ""} ${ratio}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          loading={isOpening ? "eager" : "lazy"}
          sizes={isScreenshot ? "(min-width: 640px) 38rem, 100vw" : "(min-width: 1280px) 24rem, (min-width: 640px) 33vw, 50vw"}
          className={`object-cover ${isScreenshot ? "object-top" : ""}`}
        />
      </button>
      <figcaption className="mt-2 text-pretty">{caption}</figcaption>
      {isOpen &&
        createPortal(
          <dialog
            ref={(dialog) => {
              if (dialog && !dialog.open) dialog.showModal();
            }}
            aria-label={caption}
            onClick={(event) => event.currentTarget.close()}
            onClose={() => setIsOpen(false)}
            className="m-auto max-w-none cursor-zoom-out bg-transparent text-sm text-white backdrop:bg-black/85"
          >
            <div className="relative h-[78svh] w-[90vw]">
              <Image src={src} alt={alt} fill sizes="90vw" className="object-contain" />
            </div>
            <div className="mt-4 flex justify-center gap-6">
              <p>{caption}</p>
              <button type="button" className="underline underline-offset-4">
                Close
              </button>
            </div>
          </dialog>,
          document.body,
        )}
    </figure>
  );
}
