/** A single position held at an organization. */
export interface Role {
  /** The job title alone, without the arrangement, e.g. "Data Scientist" rather than "Data Scientist Intern". */
  position: string;
  period: string;
  details?: {
    /** The few sentences shown on the page, shortened from `description` without adding a claim. */
    summary: string;
    description: string;
    achievements: string[];
    skills?: string[];
  };
}

/** One organization, with its roles listed newest first. `logo` may be empty when no logo file exists yet. */
export interface Experience {
  company: string;
  logo: string;
  url?: string;
  roles: Role[];
}

export const experienceData: Experience[] = [
  {
    company: "GoTo",
    logo: "/images/logos/goto.jpeg",
    url: "https://www.gotocompany.com",
    roles: [
      {
        position: "Data Scientist",
        period: "Nov 2026 – Present",
        details: {
          summary: "Develop agentic AI for GoPay's LLM customer service chatbot. I research agent architectures, build proofs of concept, and evaluate how well they handle customer issues.",
          description: "At GoTo I'm a data scientist intern on the AI and LLM team for GoPay, GoTo's payments and financial services platform. I develop agentic AI for GoPay's LLM customer service chatbot by researching agent architectures, building proofs of concept, and evaluating how well they handle customer issues.",
          achievements: [],
          skills: ["LLMs", "Python"]
        }
      },
    ],
  },
  {
    company: "Telkom Indonesia",
    logo: "/images/logos/telkom-indonesia.png",
    url: "https://www.telkom.co.id",
    roles: [
      {
        position: "AI Engineer",
        period: "Aug 2026 – Nov 2026",
        details: {
          summary: "Built a sales dashboard with LLM-written insights that the sales support team uses daily in place of manually built decks. Designed a WhatsApp follow-up flow for customers who miss sales calls, which was implemented with Infomedia and Telkom IT. Labeled 267K customer records into 24 business sectors with a Python and LLM pipeline for upsell campaigns.",
          description: "At Telkom Indonesia I built a sales dashboard with FastAPI and React that the sales support team uses daily in place of hand-built Excel and PowerPoint reports, with LLM-written insights. I also built a Python pipeline that combines keyword rules, LLMs, and web search to label 267K customer records into 24 business sectors for upsell campaigns, and recommended upgrade speeds that 3 in 4 heavy users chose when they upgraded. I also designed and tested a WhatsApp follow-up flow for customers who miss sales calls, which was implemented with Infomedia and Telkom IT.",
          achievements: [],
          skills: ["Python", "FastAPI", "React", "DuckDB", "LLMs", "Business Intelligence"]
        }
      },
    ],
  },
  {
    company: "Faculty of Computer Science, Universitas Indonesia",
    logo: "/images/logos/fasilkom-ui.png",
    url: "https://cs.ui.ac.id",
    roles: [
      {
        position: "Teaching Assistant",
        period: "Aug 2024 – Dec 2026",
        details: {
          summary: "Taught tutorials on web scraping, sentiment analysis, and network analysis for Social Media Analytics, and on MIPS and AVR assembly for Introduction to Computer Organization. Graded AWS and Kubernetes work for Cloud Computing.",
          description: "As a teaching assistant at Universitas Indonesia, I wrote and led tutorials on data collection, web scraping, sentiment analysis, and network analysis for Social Media Analytics, and graded weekly AWS labs and group projects on containers, Kubernetes, and serverless functions for Cloud Computing. For Introduction to Computer Organization, I wrote and graded MIPS and AVR assembly labs and led tutorials on datapath design, I/O, and exam preparation.",
          achievements: [],
          skills: ["Teaching", "NLP", "AWS", "Assembly Language"]
        }
      },
    ],
  },
  {
    company: "Badr Interactive",
    logo: "/images/logos/badr-interactive.png",
    url: "https://badr.co.id",
    roles: [
      {
        position: "Software Engineer",
        period: "Jan 2026 – May 2026",
        details: {
          summary: "Built a DICOMDIR export for a radiology product, so hospitals can move studies to CD/DVD or other imaging systems. Added each AI module's urgency score to the worklist to show radiologists which one flagged a study as urgent. Restricted downloads and deletions to authorized roles.",
          description: "At Badr Interactive I added a DICOMDIR export (Python, React, Vue) to a hospital radiology system (PACS), so hospitals can move scans to CD/DVD or another imaging system, which the product could not do before. I also restricted who can download or delete patient scans, then verified the fix on a client hospital's live system. On the radiologists' worklist, I added each AI model's urgency score, so they can see which model flagged a scan as urgent, and a 10-second refresh so new AI-analyzed scans appear without reloading.",
          achievements: [],
          skills: ["Python", "React", "Vue.js", "RBAC", "DICOM"]
        }
      },
    ],
  },
  {
    company: "Universitas Indonesia Center for Legal Informatics",
    logo: "/images/logos/lexin.png",
    url: "https://lexin.cs.ui.ac.id",
    roles: [
      {
        position: "AI Engineer",
        period: "Jul 2025 – Dec 2025",
        details: {
          summary: "Cut the response time of a RAG legal chatbot from 60–\u2060120 to 20–\u206030 seconds per query by parallelizing retrieval and batching embedding requests. Built a check that removes citations to documents that don't exist. Fixed recurring production downtime by separating environment configurations and adding a fallback for when the vector database fails.",
          description: "At Lexin, the legal informatics lab at Universitas Indonesia, I cut the response time of Lexin Chat, a retrieval-augmented generation (RAG) chatbot for Indonesian law, from 60–120 to 20–30 seconds per question by running its search steps in parallel and batching embedding requests. I also built a citation check that drops legal references missing from the database, so answers only cite documents that exist. To stop recurring downtime, I separated the environment settings and added a fallback search for when the vector database fails.",
          achievements: [],
          skills: ["RAG", "LLMs", "FastAPI", "Elasticsearch", "Pinecone"]
        }
      },
    ],
  },
  {
    company: "BEM Fasilkom UI",
    logo: "/images/logos/bem-fasilkom.png",
    url: "https://bem.cs.ui.ac.id",
    roles: [
      {
        position: "Vice President",
        period: "May 2025 – Mar 2026",
        details: {
          summary: "Co-led a 167-member student executive board with the President, overseeing six divisions with 11 departments and bureaus. Reviewed and approved program proposals, and represented the board in university-wide discussions on tuition policy.",
          description: "As Vice President of BEM Fasilkom UI, I co-led the 167-member student executive board with the President, overseeing six divisions with 11 departments and bureaus. I reviewed and approved program proposals before they ran. I also represented the board in a company visit to GoTo and a partnership proposal to PwC, and voiced students' positions in university forums on tuition policy.",
          achievements: [],
          skills: ["Leadership", "Stakeholder Management", "Advocacy", "Public Speaking"]
        }
      },
    ],
  },
];
