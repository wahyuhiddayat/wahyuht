"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeSwitcher from "./ThemeSwitcher";
import { personalData } from "@/data/personal";

const NAV_ITEMS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

/** Returns the id of the last section whose top has passed the upper part of the screen, or an empty string above them all. */
function useActiveSection() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateActiveSection = () => {
      const readingLine = window.innerHeight * 0.4;
      const isAtPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const passedSections = [...document.querySelectorAll("section[id]")].filter(
        (section) => isAtPageEnd || section.getBoundingClientRect().top <= readingLine,
      );
      setActiveSection(passedSections.at(-1)?.id ?? "");
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    // Sections have no position until the page is laid out, and no scroll event follows that.
    const pageResizeObserver = new ResizeObserver(updateActiveSection);
    pageResizeObserver.observe(document.body);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      pageResizeObserver.disconnect();
    };
  }, []);

  return activeSection;
}

/** Shows the site name and section links in a bar that stays on screen and marks the current section. */
export default function Navbar() {
  const visibleSection = useActiveSection();
  const activeSection = usePathname().startsWith("/projects/") ? "projects" : visibleSection;

  return (
    <div className="sticky top-0 z-50 border-b border-hairline bg-paper">
      <nav className="page flex h-16 items-center justify-between" aria-label="Primary">
        <Link href="/#home" className="hidden min-h-11 items-center font-semibold text-ink sm:inline-flex">
          {personalData.name}
        </Link>
        <div className="flex h-full flex-1 items-center gap-6 sm:flex-none sm:gap-8">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeSection === id;
            return (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={isActive ? "true" : undefined}
                className={`-mb-px inline-flex h-full items-center border-b text-sm transition-colors hover:text-ink ${
                  isActive ? "border-ink text-ink" : "border-transparent text-muted"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <div className="-mr-3.5 ml-auto sm:ml-0">
            <ThemeSwitcher />
          </div>
        </div>
      </nav>
    </div>
  );
}
