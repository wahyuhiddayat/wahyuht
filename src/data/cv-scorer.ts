/** Content of the CV Scorer project page. Every claim comes from the slides in `public/slides/` or the team's repositories. */
export const cvScorerData = {
  path: "/projects/cv-scorer",
  title: "CV Scorer: Cloud-Based AI Resume Evaluation",
  metaDescription:
    "A group project that checks how well a CV matches a job description, with a FastAPI backend on AWS and an AI service built on Gemini 2.5 Flash.",
  byline: "Group project for the Cloud Computing course at the Faculty of Computer Science, Universitas Indonesia (2025)",
  lead: "CV Scorer is a web app that checks how well a CV matches a job description. Users upload a PDF and paste the job description, and the app returns a match score, a short summary, missing skills, and a project idea to practice them. I built the AI service, which uses Gemini 2.5 Flash to compare the two. My teammates built the rest of the app and its deployment on AWS.",
  links: [
    { label: "Slides (PDF, in Indonesian)", url: "/slides/cv-scorer-slides.pdf" },
    { label: "Backend code", url: "https://github.com/komputasi-awan/tk-kowan" },
    { label: "Frontend code", url: "https://github.com/komputasi-awan/tk-kowan-fe" },
  ],
  picture: {
    src: "/images/projects/cv-scorer-missing-skills.webp",
    alt: "A fictional CV with Python, FastAPI, PostgreSQL, Redis, Docker, and Django highlighted, next to a match score of 70 out of 100 and four missing skills: AWS, Kubernetes, message queues, and monitoring tools",
    caption:
      "This is the result for a fictional CV and a backend engineer job. The highlighted skills are the ones the job asks for.",
  },
  problem: {
    title: "The Problem",
    paragraphs: [
      "Applicants often fail the first screening because their CV does not cover what the job asks for, and it is hard for them to see what is missing. Companies have the opposite problem, since reading many CVs takes time and can be subjective.",
      "We wanted one upload to show how well a CV fits a job and what to work on next.",
    ],
  },
  approach: {
    title: "What We Did",
    paragraphs: [
      "We split the app across several services, so each one did the job it was suited for:",
    ],
  },
  services: [
    { name: "Vercel and Firebase", explanation: "Vercel hosted the Next.js frontend, and Firebase Authentication handled login with email or Google." },
    { name: "Amazon EC2", explanation: "The FastAPI backend ran as two replicas on a k3s cluster, a lightweight version of Kubernetes." },
    { name: "AWS Lambda", explanation: "A separate function extracted the text from the PDF, outside the main server." },
    { name: "Amazon S3", explanation: "A private bucket stored the CVs in one folder per user. A file could only be opened through a temporary link that expired after one hour." },
  ],
  deployment:
    "GitHub Actions deployed the backend on every push to main. It built a Docker image, uploaded it to Docker Hub, and restarted the replicas.",
  aiService: {
    title: "The AI Service",
    paragraphs: [
      "The results page needs the same four fields every time, but a language model returns free text. My prompt therefore asks Gemini for a fixed JSON structure with a score from 0 to 100, a summary of two or three sentences, up to five missing skills, and one project recommendation.",
      "Gemini can still ignore those instructions, so the code checks the response. It removes Markdown code fences, converts the score to an integer, and keeps at most five skills.",
      "The service also separates two kinds of failure. The API returns a 502 error when Gemini's response is not valid JSON, and a 503 error when the request to Gemini fails.",
    ],
  },
  limitations: {
    title: "Limitations",
    paragraphs: [
      "We did not measure how accurate the scores are, and the same CV can get a different score when it is analyzed again. If no text can be extracted from a PDF, the app still returns a score. The API also does not check the user's login token, so checking it would be the first thing to fix before real use.",
    ],
  },
};
