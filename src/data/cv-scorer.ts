/** Content of the CV Scorer project page. Every claim comes from the slides in `public/slides/` or the team's repositories. */
export const cvScorerData = {
  path: "/projects/cv-scorer",
  title: "CV Scorer: Cloud-Based AI Resume Evaluation",
  metaDescription:
    "A group project that evaluates how well a CV matches a job description, with a FastAPI backend on AWS and an AI service built on Gemini 2.5 Flash.",
  byline: "Group project for the Cloud Computing course at the Faculty of Computer Science, Universitas Indonesia (2025)",
  lead: "CV Scorer is a web app that evaluates how well a CV matches a job description. Users upload a PDF and paste the job description, and the app returns a match score, a short summary, the missing skills, and a project idea for practicing them. I built the AI service, which uses Gemini 2.5 Flash to compare the CV with the job description. My teammates built the rest of the app and deployed it on AWS.",
  links: [
    { label: "Slides (PDF, in Indonesian)", url: "/slides/cv-scorer-slides.pdf" },
    { label: "Backend code", url: "https://github.com/komputasi-awan/tk-kowan" },
    { label: "Frontend code", url: "https://github.com/komputasi-awan/tk-kowan-fe" },
  ],
  picture: {
    src: "/images/projects/cv-scorer-missing-skills.webp",
    alt: "A fictional CV with Python, FastAPI, PostgreSQL, Redis, Docker, and Django highlighted, next to a match score of 70 out of 100 and four missing skills: AWS, Kubernetes, message queues, and monitoring tools",
    caption:
      "This is the result for a fictional CV and a backend engineer job. Skills highlighted in the CV match the job description.",
  },
  problem: {
    title: "The Problem",
    paragraphs: [
      "Applicants often fail the first screening because their CV does not cover the job requirements, and it can be hard for them to tell what is missing. For companies, reviewing many CVs takes time and can be subjective. We wanted a single upload to show how well a CV fits a job and which skills to work on next.",
    ],
  },
  approach: {
    title: "What We Did",
    paragraphs: ["We used a different cloud service for each part of the app:"],
  },
  services: [
    {
      name: "Vercel and Firebase",
      explanation: "Vercel hosted the Next.js frontend, and Firebase Authentication handled login with email or Google.",
    },
    {
      name: "Amazon EC2",
      explanation: "The FastAPI backend ran as two replicas on k3s, a lightweight Kubernetes distribution.",
    },
    {
      name: "AWS Lambda",
      explanation: "A serverless function extracted the text from the PDF, so this work did not run on the main server.",
    },
    {
      name: "Amazon S3",
      explanation:
        "A private bucket stored the CVs in a separate folder for each user. Files could only be opened through presigned URLs that expired after one hour.",
    },
  ],
  deployment:
    "Every push to the main branch triggered GitHub Actions, which built a Docker image, pushed it to Docker Hub, and updated the backend.",
  aiService: {
    title: "The AI Service",
    paragraphs: [
      "The results page needed the same four fields every time, while an LLM can return text in any format. I wrote a prompt that asked Gemini for a fixed JSON structure with a score between 0 and 100, a summary of two or three sentences, up to five missing skills, and one project recommendation.",
      "Gemini could still ignore those instructions, so the service cleaned up each response before returning it. It removed Markdown code fences, converted the score to an integer, and kept at most five skills.",
      "Errors were also handled separately. The API returned a 502 error if Gemini's response was not valid JSON, and a 503 error if Gemini was unavailable or rejected the request.",
    ],
  },
  limitations: {
    title: "Limitations",
    paragraphs: [
      "We did not measure how accurate the scores are, and the same CV can get a different score when it is analyzed again. The app also returns a score when no text can be extracted from the PDF. The API does not verify the user's login token, which would need to be fixed before real use.",
    ],
  },
};
