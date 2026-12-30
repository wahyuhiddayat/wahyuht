/** Content of the thesis page. Every figure comes from the defense slides in `links`. */
export const thesisData = {
  path: "/projects/vectorless-vs-vector-retrieval",
  title: "Vectorless vs. Vector Retrieval for Legal Documents",
  metaDescription:
    "An undergraduate thesis on searching Indonesian regulations. An LLM that reads the text ranks answers better than vector search, at about 150 times the tokens.",
  byline: "Undergraduate thesis at Universitas Indonesia, 2026",
  lead: "I tested whether an LLM that reads regulations can find the right article better than vector search, the usual search step in RAG. It ranked the answers higher, but used about 150 times the tokens and took 16 times as long.",
  links: [
    { label: "Slides (PDF)", url: "/slides/vectorless-vs-vector-retrieval.pdf" },
    {
      label: "Source code",
      url: "https://github.com/wahyuhiddayat/vectorless-and-vector-based-retrieval-for-indonesian-legal-documents",
    },
    { label: "Dataset", url: "https://huggingface.co/datasets/wahyyuht/skripsi-data" },
  ],
  problem: {
    title: "The Problem",
    paragraphs: [
      "People ask about the law in everyday words, but the answer sits in a specific article, clause, or detail of a regulation. A chatbot that answers legal questions depends on finding it. If the right article is missing or ranked low, the answer has nothing correct to stand on.",
    ],
  },
  example: {
    question: "Cuti melahirkan sekarang berapa lama sih?",
    explanation:
      "asks how long maternity leave is now. The answer is spread over three places in Law No. 4 of 2024, which cover the length of the leave, the special conditions that extend it, and the pay during it.",
  },
  approach: {
    title: "How I Tested It",
    paragraphs: [
      "Vector search turns every article into numbers that represent its meaning and finds the ones closest to the question, then a reranker scores them one at a time. The vectorless approach skips those numbers. Keyword search and an LLM pick a few regulations, then the LLM reads the candidate articles together and puts them in order.",
      "I collected 308 regulations and had one LLM write questions about them and another review them, which left 713. On 357 of them I compared 45 setups and tuned the best one of each approach. The other 356 stayed unused until the final test.",
    ],
  },
  results: {
    title: "What Came Out",
    paragraphs: [
      "Vectorless put the right articles higher. The lead is statistically significant, but the effect is small, and both approaches find the answer somewhere in the top ten about equally often.",
      "The gap is widest when the answer sits in two different articles. Vectorless put both in the first two results for 62 of 78 questions, and vector did for 36.",
    ],
  },
  rankingQuality: {
    caption: "Ranking quality (MAP@10) on the 356 test questions. A score of 1 means every correct article comes first.",
    scaleMaximum: 1,
    values: [
      { name: "Vectorless", value: 0.9489, label: "0.949", isEmphasized: true },
      { name: "Vector", value: 0.875, label: "0.875" },
      { name: "Keyword search", value: 0.6684, label: "0.668" },
    ],
  },
  cost: {
    title: "What It Costs",
    paragraphs: [
      "Reading takes time and tokens. A vectorless search used 163,331 tokens and 42.4 seconds on average. Vector search used 1,065 tokens and 2.7 seconds, not counting the question rewriting, which was prepared in advance.",
      "A vectorless search costs a few US cents, which is a small price for one important question. At 10,000 questions a day, it becomes 1.6 billion tokens against 11 million.",
      "So I would use vector search when there are many questions or a small budget, and vectorless when answers need several articles. A lighter vectorless setup with a single LLM call came close with about 8% of the tokens, but it was not part of the final test.",
    ],
  },
  limitations: {
    title: "Limitations",
    paragraphs: [
      "I only measured search, not whether better ranking leads to better chatbot answers. The two approaches also differ in several parts, so I cannot say which part causes the gap.",
      "The regulations come from one portal and every setup ran once. The questions were written by an LLM and no legal expert checked them. Real questions are often shorter and less clear, so real scores may differ.",
    ],
  },
};
