import { ctScansData } from './ct-scans';
import { personalData } from './personal';
import { retailData } from './retail';
import { tebeiData } from './tebei';
import { thesisData } from './thesis';

export interface ProjectDetail {
  title: string;
  /** Listed before the other projects in the grid. */
  featured?: boolean;
  description: string;
  date: string;
  skills: string[];
  metric?: string;
  /** Path of the project's own page on this site. */
  pagePath?: string;
  links?: {
    website?: string;
    github?: string;
  };
}

export const projectsData: ProjectDetail[] = [
  {
    title: thesisData.title,
    featured: true,
    description: "My undergraduate thesis compared vector search with a vectorless approach, where an LLM reads the text itself, on 308 Indonesian regulations. Across 356 test questions, the LLM ranked the right articles higher, but used about 150 times the tokens and took 16 times as long.",
    date: "2026",
    skills: ["Python", "LLMs", "Embeddings", "Qdrant", "BM25"],
    metric: "MAP@10: 0.949 (vectorless) vs. 0.875 (vector)",
    pagePath: thesisData.path
  },
  {
    title: tebeiData.title,
    featured: true,
    description: "A group project that finds a photo among 31,783 from a description in English or Indonesian. I compared 26 search setups and kept one image model, which put the right photo in the top 10 for 74.8% of test queries.",
    date: "2026",
    skills: ["Python", "FastAPI", "SigLIP 2", "Qdrant", "Docker"],
    pagePath: tebeiData.path
  },
  {
    title: "CV-to-Job Matching Platform",
    description: "A group project that scores CVs on AWS. I built the Gemini 2.5 Flash service that compares a CV with a job description and returns a fit score, missing skills, and a suggested project.",
    date: "2025",
    skills: ["Python", "FastAPI", "Gemini", "AWS"]
  },
  {
    title: "Diffusion-Based Image Inpainting",
    description: "I trained a diffusion model (DDPM) from scratch on 3,440 emoji images and used RePaint sampling to fill in masked regions.",
    date: "2025",
    skills: ["PyTorch", "Diffusers", "DDPM", "Computer Vision"],
    metric: "0.701 SSIM, 0.319 LPIPS"
  },
  {
    title: "Political Sentiment Analysis on YouTube",
    description: "I built a YouTube Data API pipeline that collected 115K comments from 1,257 political videos. I then classified their sentiment with an Indonesian lexicon extended for slang and negation.",
    date: "2025",
    skills: ["Python", "NLP", "YouTube Data API", "pandas"]
  },
  {
    title: "Sokratech Fraud Risk Analytics",
    description: "For Sokratech's fraud-risk dashboard, I built the risk-score charts and guided onboarding tour in Next.js with test-driven development. I also built the risk-score distribution API, with security tests based on OWASP Top 10.",
    date: "2025",
    skills: ["Next.js", "TypeScript", "Jest", "PostgreSQL"],
    links: {
      website: "https://monitoring-fe-next-1277451848.us-central1.run.app/"
    }
  },
  {
    title: ctScansData.title,
    description: "A group project that trained seven neural networks from scratch to name 11 organs in CT images. My ResNet-34 scored highest and placed our team 2nd of 6 in the class competition.",
    date: "2025",
    skills: ["PyTorch", "ResNet-34", "Optuna", "Deep Learning"],
    pagePath: ctScansData.path,
    metric: "Validation macro F1: 0.9608 (CNN baseline) vs. 0.9744 (ResNet-34)"
  },
  {
    title: retailData.title,
    featured: true,
    description: "A group project on what an online gift shop's customers buy together. I cleaned a year of orders and mined 1,275 rules with FP-Growth, one customer segment at a time. In the three largest segments, 95% to 100% of them also held for customers they were not mined from.",
    date: "2025",
    skills: ["Python", "FP-Growth", "scikit-learn", "pandas"],
    pagePath: retailData.path,
    links: {
      website: "https://wahyuhiddayat.github.io/anomaly-detection-in-customer-purchasing-pattern/dashboard/",
      github: "https://github.com/wahyuhiddayat/anomaly-detection-in-customer-purchasing-pattern"
    }
  },
  {
    title: "wahyuht",
    description: "Responsive portfolio website built with Next.js and TypeScript, featuring light and dark themes.",
    date: "2025",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: {
      website: personalData.siteUrl,
      github: "https://github.com/wahyuhiddayat/wahyuht"
    }
  },
  {
    title: "Letterbookd",
    description: "Full-stack social platform for book enthusiasts with a Django web app and Flutter mobile app, enabling profile management, search, and real-time data sync.",
    date: "2023",
    skills: ["Django", "Flutter", "Dart", "Bootstrap", "SQL", "REST API"],
    links: {
      github: "https://github.com/letterbookd/letterbookd"
    }
  }
];
