export interface SkillCategory {
  title: string;
  skills: string;
}

export const skillsData: SkillCategory[] = [
  { title: "Languages", skills: "Python, SQL, Java, Go, TypeScript, JavaScript, Dart, HTML/CSS, Shell" },
  { title: "AI & Machine Learning", skills: "Natural Language Processing, Computer Vision, Deep Learning, LLMs, RAG, PyTorch, TensorFlow, scikit-learn, Hugging Face, OpenCV" },
  { title: "Data Science & Analytics", skills: "Statistical Analysis, Experimental Design, Social Network Analysis, Data Visualization, Web Scraping, pandas, Tableau" },
  { title: "Web & Mobile", skills: "FastAPI, Django, Spring Boot, React, Next.js, Vue.js, Flutter, Streamlit, Tailwind CSS" },
  { title: "Databases & Search", skills: "PostgreSQL, Supabase, Elasticsearch, Qdrant, Pinecone, ChromaDB, FAISS, Apache Spark, Hadoop" },
  { title: "Cloud & DevOps", skills: "Docker, Kubernetes, AWS, GCP, Serverless, RabbitMQ, Prometheus, Grafana, Git" },
];
