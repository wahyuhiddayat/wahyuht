import { personalData } from './personal';

/** The kind of work a project shows; the page groups projects by it, analytics first. */
export type ProjectCategory = "analytics" | "ai" | "software";

export interface ProjectDetail {
  title: string;
  category: ProjectCategory;
  description: string;
  date: string;
  imageUrl?: string;
  skills: string[];
  metric?: string;
  links?: {
    website?: string;
    github?: string;
  };
}

export const projectsData: ProjectDetail[] = [
  {
    title: "Vectorless vs. Vector Retrieval for Legal Documents",
    category: "ai",
    description: "My undergraduate thesis compared LLM-based retrieval that navigates document structure with vector search across 308 Indonesian regulations. The LLM approach scored higher, but used about 150 times the tokens and 16 times the latency per query.",
    date: "2026",
    skills: ["Python", "LLMs", "Qdrant", "BM25", "Evaluation"],
    metric: "MAP@10: 0.875 (vector) vs. 0.949 (LLM-based)"
  },
  {
    title: "Multimodal Image Search Engine",
    category: "ai",
    description: "A group project that searches 31,783 Flickr30k photos with text. I built the hybrid retrieval that combines BM25 keyword and CLIP semantic results, plus Gemini query expansion and Rocchio feedback.",
    date: "2026",
    skills: ["Python", "FastAPI", "CLIP", "BM25", "Gemini"]
  },
  {
    title: "CV-to-Job Matching Platform",
    category: "ai",
    description: "A group project that scores CVs on AWS. I built the Gemini 2.5 Flash service that compares a CV with a job description and returns a fit score, missing skills, and a suggested project.",
    date: "2025",
    skills: ["Python", "FastAPI", "Gemini", "AWS"]
  },
  {
    title: "Diffusion-Based Image Inpainting",
    category: "ai",
    description: "I trained a diffusion model (DDPM) from scratch on 3,440 emoji images and used RePaint sampling to fill in masked regions.",
    date: "2025",
    skills: ["PyTorch", "Diffusers", "DDPM", "Computer Vision"],
    metric: "0.701 SSIM, 0.319 LPIPS"
  },
  {
    title: "Political Sentiment Analysis on YouTube",
    category: "analytics",
    description: "I built a YouTube Data API pipeline that collected 115K comments from 1,257 political videos. I then classified their sentiment with an Indonesian lexicon extended for slang and negation.",
    date: "2025",
    skills: ["Python", "NLP", "YouTube Data API", "Pandas"]
  },
  {
    title: "Sokratech Fraud Risk Analytics",
    category: "analytics",
    description: "For Sokratech's fraud-risk dashboard, I built the risk-score charts and guided onboarding tour in Next.js with test-driven development. I also built the risk-score distribution API, with security tests based on OWASP Top 10.",
    date: "2025",
    imageUrl: "/images/projects/sokratech.png",
    skills: ["Next.js", "TypeScript", "Jest", "PostgreSQL"],
    links: {
      website: "https://monitoring-fe-next-1277451848.us-central1.run.app/"
    }
  },
  {
    title: "Biomedical Organ Classification from CT Scans",
    category: "ai",
    description: "I trained ResNet-34 from scratch on 49,174 CT images to classify 11 organs.",
    date: "2025",
    skills: ["PyTorch", "ResNet-34", "Optuna", "Deep Learning"],
    metric: "Macro F1: 0.9608 (CNN baseline) vs. 0.9744 (ResNet-34)"
  },
  {
    title: "Retail Market Basket Analysis",
    category: "analytics",
    description: "I mined product combinations from 19,946 transactions with FP-Growth to find bundle and cross-sell candidates for each of five customer segments. I also built a Streamlit dashboard that shows the team's segments, product combinations, and anomalies in one place.",
    date: "2025",
    imageUrl: "/images/projects/anomaly-detection.png",
    skills: ["Python", "FP-Growth", "Streamlit", "Pandas"],
    links: {
      website: "https://outlier-data.streamlit.app/",
      github: "https://github.com/wahyuhiddayat/anomaly-detection-in-customer-purchasing-pattern"
    }
  },
  {
    title: "wahyuht",
    category: "software",
    description: "Responsive portfolio website built with Next.js and TypeScript, featuring light and dark themes and restrained motion with Framer Motion.",
    date: "2025",
    imageUrl: "/images/projects/wahyuht.png",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    links: {
      website: personalData.siteUrl,
      github: "https://github.com/wahyuhiddayat/wahyuht"
    }
  },
  {
    title: "Letterbookd",
    category: "software",
    description: "Full-stack social platform for book enthusiasts with a Django web app and Flutter mobile app, enabling profile management, search, and real-time data sync.",
    date: "2023",
    imageUrl: "/images/projects/letterbookd.png",
    skills: ["Django", "Flutter", "Dart", "Bootstrap", "SQL", "REST API"],
    links: {
      github: "https://github.com/letterbookd/letterbookd"
    }
  }
];
