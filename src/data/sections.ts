/**
 * Headline for each section. Every headline restates something already in the
 * other data files, Wahyu's CV, or his LinkedIn About, so it adds no new claim.
 */
export interface SectionIntro {
  headline: string;
}

export const sectionIntros = {
  about: {
    headline: "Using data and AI to understand business needs and support decisions.",
  },
  experience: {
    headline: "Business intelligence, data science, and software roles, alongside student leadership.",
  },
  projects: {
    headline: "Analytics, AI, and software projects.",
  },
  skills: {
    headline: "Tools I use across analytics, ML, and the web.",
  },
  education: {
    headline: "Computer Science at Universitas Indonesia.",
  },
  gallery: {
    headline: "Campus, office visits, and the people around them.",
  },
  contact: {
    headline: "Talk about a role, a project, or anything in between.",
  },
} satisfies Record<string, SectionIntro>;
