/** A single position held at an organization. */
export interface Role {
  /** The job title alone, without the arrangement, e.g. "Data Scientist" rather than "Data Scientist Intern". */
  position: string;
  period: string;
  details?: {
    /** One sentence shown on the page, shortened from `description` without adding a claim. */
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
          summary: "Research and evaluate LLM chatbot architectures for GoPay, and develop proof-of-concept solutions to improve its customer service chatbot.",
          description: "At GoTo I'm a data scientist intern on the AI and LLM team for GoPay, GoTo's payments and financial services platform. I research and evaluate LLM chatbot architectures, and develop proof-of-concept solutions to improve GoPay's customer service chatbot.",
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
          summary: "Built a sales dashboard (FastAPI, React) used daily by the sales support team, and a Python and LLM pipeline that labeled 267K customer records into 24 business sectors for upsell campaigns.",
          description: "At Telkom Indonesia I built a sales dashboard with FastAPI and React that the sales support team uses daily in place of hand-built Excel and PowerPoint reports, with LLM-written insights. I also built a Python pipeline that combines keyword rules, LLMs, and web search to label 267K customer records into 24 business sectors for upsell campaigns, and recommended upgrade speeds that 3 in 4 heavy users chose when they upgraded. With Infomedia and Telkom IT, I designed and tested a WhatsApp follow-up flow for customers who miss sales calls.",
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
        period: "Aug 2024 – Present",
        details: {
          summary: "Write and lead tutorials on web scraping, sentiment analysis, and network analysis for Social Media Analytics, and grade AWS labs and Kubernetes projects for Cloud Computing.",
          description: "As a teaching assistant at Universitas Indonesia, I write and lead tutorials on data collection, web scraping, sentiment analysis, and network analysis for Social Media Analytics, and grade weekly AWS labs and group projects on containers, Kubernetes, and serverless functions for Cloud Computing. For Introduction to Computer Organization, I wrote and graded MIPS and AVR assembly labs and led tutorials on datapath design, I/O, and exam preparation.",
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
          summary: "Built a DICOMDIR export (Python, React, Vue) that lets hospitals move radiology studies to CD/DVD or other imaging systems, and showed each AI model's urgency score on the radiologists' worklist.",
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
          summary: "Cut response time of a retrieval-augmented generation (RAG) legal chatbot from 60–\u2060120 to 20–\u206030 seconds per query by parallelizing retrieval, and built a check that drops citations to documents that don't exist.",
          description: "At Lexin, the legal informatics lab at Universitas Indonesia, I cut the response time of Lexin Chat, a retrieval-augmented generation (RAG) chatbot for Indonesian law, from 60–120 to 20–30 seconds per question by running its search steps in parallel. I also built a citation check that drops legal references missing from the database, so answers only cite documents that exist. To stop recurring downtime, I separated the environment settings and added a fallback search when one database fails.",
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
          summary: "Co-led a 167-member student executive board with the President, overseeing six divisions with 11 departments and bureaus.",
          description: "As Vice President of BEM Fasilkom UI, I co-led the 167-member student executive board with the President, overseeing six divisions with 11 departments and bureaus. I reviewed and approved program proposals before they ran. I also represented the board in a company visit to GoTo and a partnership proposal to PwC, and voiced students' positions in university forums on tuition policy.",
          achievements: [],
          skills: ["Leadership", "Stakeholder Management", "Advocacy", "Public Speaking"]
        }
      },
    ],
  },
];
