/** A single position held at an organization. */
export interface Role {
  /** The job title alone, without the arrangement, e.g. "Data Scientist" rather than "Data Scientist Intern". */
  position: string;
  /** The working arrangement shown on its own line, e.g. "Internship" or "Part-time". */
  employmentType?: string;
  period: string;
  details?: {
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
        employmentType: "Internship",
        period: "Nov 2026 – Present",
        details: {
          description: "At GoTo I'm a data scientist intern on the AI and LLM team for GoPay, GoTo's payments and financial services platform.",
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
        position: "AI Engineer – Business Intelligence & Analytics",
        employmentType: "Internship",
        period: "Aug 2026 – Nov 2026",
        details: {
          description: "At Telkom Indonesia I built a sales dashboard that replaced the team's hand-built Excel and PowerPoint reports, with AI-written insights. I also built an AI tool that labels each customer's industry for campaign planning, and recommended upgrade speeds that 3 in 4 heavy users chose when they upgraded. With Infomedia and Telkom IT, I designed and tested a WhatsApp follow-up flow for customers who miss sales calls.",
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
        employmentType: "Part-time",
        period: "Aug 2024 – Present",
        details: {
          description: "As a teaching assistant at Universitas Indonesia, I've supported Social Media Analytics, Cloud Computing, and Introduction to Computer Organization.",
          achievements: [],
          skills: ["Teaching", "NLP", "AWS", "Assembly Language"]
        }
      },
    ],
  },
  {
    company: "PT Badr Interactive",
    logo: "/images/logos/badr-interactive.png",
    roles: [
      {
        position: "Software Engineer",
        employmentType: "Internship",
        period: "Jan 2026 – May 2026",
        details: {
          description: "At Badr Interactive I added a DICOMDIR export to a hospital radiology system (PACS), so hospitals can move scans to CD/DVD or another imaging system, which the product could not do before. I also restricted who can download or delete patient scans, then verified the fix on a client hospital's live system. On the radiologists' worklist, I added each AI model's urgency score and a 10-second refresh so new AI-analyzed scans appear without reloading.",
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
        employmentType: "Internship",
        period: "Aug 2025 – Dec 2025",
        details: {
          description: "At Lexin, the legal informatics lab at Universitas Indonesia, I cut the response time of Lexin Chat, an AI chatbot for Indonesian law, from 60–120 to 20–30 seconds per question by running its search steps in parallel. I also built a citation check so answers only cite documents the chatbot actually retrieved. To stop recurring downtime, I separated the environment settings and added a fallback search when one database fails.",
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
        employmentType: "Student organization",
        period: "May 2025 – Mar 2026",
        details: {
          description: "As Vice President of BEM Fasilkom UI, I co-led the 167-member student executive board with the President, overseeing six divisions. I reviewed and approved program proposals before they ran. I also represented the board in a company visit to GoTo and a partnership proposal to PwC, and voiced students' positions in university forums on tuition policy.",
          achievements: [],
          skills: ["Leadership", "Stakeholder Management", "Advocacy", "Public Speaking"]
        }
      },
      {
        position: "Deputy of Advocacy and Student Welfare",
        period: "Mar 2024 – Apr 2025",
      },
      {
        position: "Staff of Advocacy and Student Welfare",
        period: "Apr 2023 – Feb 2024",
      },
    ],
  },
];
