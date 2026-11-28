import { personalData } from "./personal";

/**
 * Headline for each section: one sentence that restates something already in the
 * other data files, so it adds no new claim.
 */
export interface SectionIntro {
  headline: string;
}

export const sectionIntros = {
  about: {
    headline: "Building useful products with AI and data.",
  },
  experience: {
    headline: "AI, data, and software roles, alongside student leadership.",
  },
  projects: {
    headline: "Retrieval, vision, and data projects.",
  },
  skills: {
    headline: "Tools I use across data, ML, and the web.",
  },
  education: {
    headline: "Computer Science at Universitas Indonesia.",
  },
  gallery: {
    headline: "Campus, office visits, and the people around them.",
  },
  contact: {
    headline: `${personalData.availability}.`,
  },
} satisfies Record<string, SectionIntro>;
