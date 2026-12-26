/** Content of the thesis page. Every figure comes from the defense slides in `links`. */

export type RetrievalMethod = "vectorless" | "vector" | "keyword";

export interface MethodValue {
  method: RetrievalMethod;
  value: number;
  /** The value as printed at the end of its bar. */
  label: string;
}

export interface MethodComparison {
  title: string;
  note: string;
  /** The value that fills the whole bar width. */
  scaleMaximum: number;
  values: MethodValue[];
}

export const METHOD_NAMES: Record<RetrievalMethod, string> = {
  vectorless: "Vectorless",
  vector: "Vector",
  keyword: "Keyword Search",
};

export const thesisData = {
  path: "/projects/vectorless-vs-vector-retrieval",
  title: "Vectorless vs. Vector Retrieval for Legal Documents",
  metaDescription:
    "An undergraduate thesis on searching Indonesian regulations. An LLM that reads the text ranks answers better than vector search, at about 150 times the tokens.",
  lead: "I tested whether an LLM that reads regulations can find the right article better than vector search, the usual search step in RAG. It ranked the answers higher, but used about 150 times the tokens and took 16 times as long.",
  facts: [
    { label: "Type", value: "Undergraduate thesis, Universitas Indonesia" },
    { label: "Year", value: "2026" },
    { label: "Tools", value: "Python, Qdrant, Sentence Transformers, BM25" },
    { label: "Models", value: "DeepSeek V4, BGE-M3, GPT-5, Claude Sonnet 4.6, Gemini 2.5" },
  ],
  links: [
    { label: "View slides (PDF)", url: "/slides/vectorless-vs-vector-retrieval.pdf" },
    {
      label: "Source code",
      url: "https://github.com/wahyuhiddayat/vectorless-and-vector-based-retrieval-for-indonesian-legal-documents",
    },
    { label: "Dataset", url: "https://huggingface.co/datasets/wahyyuht/skripsi-data" },
  ],
  problem: {
    paragraphs: [
      "People ask about the law in everyday words, but the answer sits in a specific article (pasal), clause (ayat), or detail (rincian) of a regulation. One question can also need several of them at once.",
      "A chatbot that answers legal questions depends on this search step. If the right article is missing or ranked low, the answer has nothing correct to stand on.",
    ],
    question: "Cuti melahirkan sekarang berapa lama sih?",
    questionTranslation: "How long is maternity leave now?",
    source: "Law No. 4 of 2024 on Mother and Child Welfare",
    provisions: [
      { reference: "Article 4, Clause 3, Detail a", text: "At least 3 months of leave, plus up to 3 more months under special conditions" },
      { reference: "Article 4, Clause 5", text: "The list of special conditions" },
      { reference: "Article 5, Clause 2", text: "Pay during leave" },
    ],
  },
  approaches: [
    {
      name: "Vector",
      description:
        "Turns every article into numbers that represent its meaning (embeddings), finds the ones closest to the question, then a reranker scores them one at a time.",
    },
    {
      name: "Vectorless",
      description:
        "Uses no embeddings. Keyword search and an LLM pick a few regulations, then the LLM reads the candidate articles together and puts them in order.",
    },
    {
      name: "Keyword Search",
      description: "Matches the words in the question with BM25. It is the baseline that both approaches have to beat.",
    },
  ],
  steps: [
    {
      title: "Build the Questions",
      description:
        "I collected 308 regulations and had one LLM write questions about them and another review them. 713 questions passed the checks.",
    },
    {
      title: "Narrow 45 Setups to Two",
      description:
        "On 357 of the questions, I compared 45 combinations of method, model, and text size, then tuned the best vectorless and the best vector setup.",
    },
    {
      title: "Run One Final Test",
      description:
        "The other 356 questions stayed unused until the end, so the final scores show how both setups handle questions they were not tuned on.",
    },
  ],
  results: {
    paragraphs: [
      "Vectorless put the right articles higher. The lead is statistically significant, but the effect is small, and both approaches find the answer somewhere in the top ten about equally often.",
      "The gap is widest when the answer sits in two different articles. Vectorless put both in the first two results for 62 of 78 questions, and vector did for 36.",
    ],
    comparisons: [
      {
        title: "Ranking Quality",
        note: "MAP@10 on 356 questions. A score of 1 means every correct article comes first.",
        scaleMaximum: 1,
        values: [
          { method: "vectorless", value: 0.9489, label: "0.949" },
          { method: "vector", value: 0.875, label: "0.875" },
          { method: "keyword", value: 0.6684, label: "0.668" },
        ],
      },
      {
        title: "Both Answers in the Top Two",
        note: "Out of 78 questions that need two different articles.",
        scaleMaximum: 78,
        values: [
          { method: "vectorless", value: 62, label: "62" },
          { method: "vector", value: 36, label: "36" },
        ],
      },
    ] satisfies MethodComparison[],
  },
  cost: {
    paragraphs: [
      "Reading takes time and tokens. A vectorless search costs a few US cents and a vector search less than one cent.",
      "That is a small price for one important question. At 10,000 questions a day, it becomes 1.6 billion tokens against 11 million.",
    ],
    comparisons: [
      {
        title: "LLM Tokens per Question",
        note: "Vector only uses an LLM to rewrite the question.",
        scaleMaximum: 163331,
        values: [
          { method: "vectorless", value: 163331, label: "163,331" },
          { method: "vector", value: 1065, label: "1,065" },
        ],
      },
      {
        title: "Average Time per Question",
        note: "The vector time leaves out question rewriting, which was prepared in advance.",
        scaleMaximum: 42.4,
        values: [
          { method: "vectorless", value: 42.4, label: "42.4 s" },
          { method: "vector", value: 2.7, label: "2.7 s" },
        ],
      },
    ] satisfies MethodComparison[],
  },
  measurements: [
    { measure: "MAP@10", vectorless: "0.9489", vector: "0.8750" },
    { measure: "Recall in the top 2", vectorless: "0.9466", vector: "0.8834" },
    { measure: "Recall in the top 10", vectorless: "0.9888", vector: "0.9789" },
    { measure: "95% of searches finish within", vectorless: "67.0 s", vector: "5.1 s" },
    { measure: "LLM calls per question", vectorless: "2", vector: "1" },
  ],
  recommendations: [
    {
      situation: "Many Questions or a Small Budget",
      setup: "Vector search with BGE-M3 and the BGE reranker",
      reason: "Its top ten holds the right articles about as often, for only 1,065 tokens per question.",
    },
    {
      situation: "Answers That Need Several Articles",
      setup: "Vectorless, choosing regulations first (hybrid-tree)",
      reason: "It put both articles in the first two results for 79% of these questions, against 46% for vector.",
    },
    {
      situation: "Somewhere in Between",
      setup: "Vectorless with a single LLM call (hybrid-flat)",
      reason: "It came close with about 8% of the tokens, but it was not part of the final test and was weaker on paraphrased questions.",
    },
  ],
  limitations: [
    {
      title: "Only Search Was Measured",
      description:
        "I did not test whether better ranking leads to better chatbot answers. The two approaches also differ in several parts, so I cannot say which part causes the gap.",
    },
    {
      title: "One Collection, One Run",
      description: "The regulations come from one portal, each question covers one regulation, and every setup ran once.",
    },
    {
      title: "Questions Written by an LLM",
      description: "No legal expert checked them. Real questions are often shorter and less clear, so real scores may differ.",
    },
  ],
};
