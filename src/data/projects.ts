import { ctScansData } from './ct-scans';
import { cvScorerData } from './cv-scorer';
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
    description: "My undergraduate thesis compares two retrieval approaches for RAG on 308 Indonesian regulations. Vector-based retrieval finds text by embedding similarity, while vectorless retrieval uses LLM reasoning in place of a vector index. On 356 held-out test queries, vectorless ranked the right articles higher, but it used about 150 times the LLM tokens and had 16 times the latency.",
    date: "2026",
    skills: ["Python", "LLMs", "Embeddings", "Qdrant", "BM25"],
    metric: "MAP@10: 0.949 (vectorless) vs. 0.875 (vector)",
    pagePath: thesisData.path
  },
  {
    title: tebeiData.title,
    featured: true,
    description: "tebei is a group project for the Information Retrieval course that searches 31,783 photos from a description in English or Indonesian. We compared 26 search configurations and chose SigLIP 2, an image-text embedding model, without any added technique. On 1,000 held-out test queries, the right photo was in the top 10 for 74.8%.",
    date: "2026",
    skills: ["Python", "FastAPI", "SigLIP 2", "Qdrant", "Docker"],
    pagePath: tebeiData.path
  },
  {
    title: cvScorerData.title,
    featured: true,
    description: "This group project for the Cloud Computing course is a web app that checks how well a CV matches a job description. It returns a match score, a short summary, missing skills, and a project idea to practice them. I built the AI service, which uses Gemini 2.5 Flash to compare the two. We ran the backend on AWS with EC2, Lambda, and S3.",
    date: "2025",
    skills: ["Python", "FastAPI", "Gemini", "AWS", "Kubernetes", "Docker"],
    pagePath: cvScorerData.path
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
    featured: true,
    description: "This group project for the Deep Learning course compares seven neural networks trained from scratch to recognize 11 organs in CT images. I built the baseline CNN and ResNet-34, which had the highest macro F1 of our networks on validation (0.974) and on the final test (0.896). It placed our team 2nd of 6 in the class Kaggle competition.",
    date: "2025",
    skills: ["PyTorch", "ResNet-34", "Optuna", "Deep Learning"],
    pagePath: ctScansData.path,
    metric: "Validation macro F1: 0.9608 (CNN baseline) vs. 0.9744 (ResNet-34)"
  },
  {
    title: retailData.title,
    featured: true,
    description: "This group project for the Data Mining course analyzes what customers of a UK online gift shop buy together. I prepared the data and mined 1,275 association rules with FP-Growth across four customer segments. We then used two anomaly detection methods to find unusual rules. Both methods flagged 47 rules, and most of the product pairs behind them were anomalous in only one segment.",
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
