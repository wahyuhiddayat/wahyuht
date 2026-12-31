/** Content of the thesis page. Every figure comes from the thesis report and its slides in `links`. */
export const thesisData = {
  path: "/projects/vectorless-vs-vector-retrieval",
  title: "Evaluating Vectorless and Vector-Based Retrieval for Indonesian Legal Documents: Effectiveness and Cost",
  metaDescription:
    "An undergraduate thesis comparing two retrieval approaches for RAG on Indonesian regulations. Vectorless ranked the right articles higher, but used about 150 times the LLM tokens.",
  byline: "Undergraduate thesis at the Faculty of Computer Science, Universitas Indonesia (2026)",
  lead: "Retrieval-augmented generation (RAG) retrieves text relevant to a query, and an LLM then generates an answer from it. My thesis compares two retrieval approaches on Indonesian regulations. Vector-based retrieval finds text by embedding similarity, while vectorless retrieval uses LLM reasoning in place of a vector index. Vectorless ranked the right articles higher, but it used about 150 times the LLM tokens and had 16 times the latency.",
  links: [
    { label: "Slides (PDF)", url: "/slides/vectorless-vs-vector-retrieval.pdf" },
    {
      label: "Source code",
      url: "https://github.com/wahyuhiddayat/vectorless-and-vector-based-retrieval-for-indonesian-legal-documents",
    },
    { label: "Dataset", url: "https://huggingface.co/datasets/wahyyuht/skripsi-data" },
  ],
  picture: {
    src: "/images/projects/thesis-rankings.webp",
    alt: "Two rankings for the same query, which needs Article 1 and Article 7. Vector-based retrieval puts them at ranks 4 and 1, and vectorless at ranks 1 and 2. Bars show both articles in the top two for 62 of 78 queries with vectorless and 36 with vector-based",
    caption:
      "This is a shortened query from the test set that needs both Article 1 and Article 7. The bars cover all 78 multi-hop test queries that need two different articles.",
  },
  problem: {
    title: "The Problem",
    paragraphs: [
      "People ask about the law in everyday words, while the answer is in a specific article, clause, or detail of a regulation. For example, someone may ask this in Indonesian:",
    ],
  },
  example: {
    query: "Cuti melahirkan sekarang berapa lama sih?",
    translation: "How long is maternity leave now?",
    explanation:
      "The full answer is in three parts of Law No. 4 of 2024, which cover the length of the leave, the conditions that extend it, and the pay during it. If retrieval misses a part or ranks it too low, the LLM may have to generate an answer without it.",
  },
  approach: {
    title: "How I Tested It",
    paragraphs: [
      "I built a benchmark of 713 queries on 308 regulations. Claude Sonnet 4.6 generated the queries, GPT-5 validated them as an LLM judge, and I reviewed every query that passed.",
      "Each approach can be built in many ways, depending on the retrieval method, the models, and whether it searches by article, clause, or detail. In the first round, I used 357 queries to test 27 vector-based and 12 vectorless configurations, plus 6 configurations of BM25 keyword search as the baseline. I tuned the best vector-based and the best vectorless configuration on the same queries. The final test compared these two on the remaining 356 queries, which I had not used before.",
      "Both finalists search by article. They first retrieve candidate articles and then rerank them:",
    ],
  },
  finalists: [
    {
      name: "Vector-based",
      steps:
        "DeepSeek V4 Flash rewrites the query, and the BGE-M3 embedding model retrieves the 100 articles with the highest cosine similarity. BGE-Reranker-v2-M3, a cross-encoder, then scores each article separately (pointwise reranking).",
    },
    {
      name: "Vectorless",
      steps:
        "BM25 and DeepSeek V4 Pro select up to five regulations, and BM25 retrieves up to 20 articles from each. DeepSeek V4 Pro then ranks all candidates together in one prompt (listwise reranking).",
    },
  ],
  results: {
    title: "Results",
    paragraphs: [
      "Both finalists had similar recall in the top 10, at 0.989 for vectorless and 0.979 for vector-based. Vectorless ranked the right articles higher, with a MAP@10 of 0.949 against 0.875. The lead is statistically significant, but the effect size is small.",
      "The lead was largest on multi-hop queries that need two different articles. Vectorless placed both in the top two for 62 of 78 queries, and vector-based did so for 36. Listwise reranking is a likely reason because the LLM compares the candidates with each other, but I did not run an ablation study to confirm it.",
    ],
  },
  rankingQuality: {
    caption: "The chart shows MAP@10 on the 356 test queries. A score of 1 means the right articles were always ranked at the top.",
    scaleMaximum: 1,
    values: [
      { name: "Vectorless", value: 0.9489, label: "0.949", isEmphasized: true },
      { name: "Vector-based", value: 0.875, label: "0.875" },
      { name: "BM25 baseline", value: 0.6684, label: "0.668" },
    ],
  },
  cost: {
    title: "Cost",
    paragraphs: [
      "Vectorless used 163,331 LLM tokens per query, with an average latency of 42.4 seconds. Vector-based used 1,065 LLM tokens per query, all for query rewriting. Its average latency was 2.7 seconds, excluding the rewriting, which I precomputed.",
      "At the API prices during my research, a vectorless query cost a few US cents. That is small for one query, but it scales with volume. At 10,000 queries a day, vectorless would use 1.6 billion tokens, compared with 11 million for vector-based.",
      "I would choose vector-based for high query volume or a small budget, and vectorless when queries are often multi-hop. A simpler vectorless configuration may work as a middle option. It calls the LLM once per query and reached a MAP@10 of 0.895 in the first round, close to the 0.897 of the best one, with about 8% of its tokens. It was not part of the final test, so this still needs to be confirmed.",
    ],
  },
  limitations: {
    title: "Limitations",
    paragraphs: [
      "I evaluated only retrieval, so this thesis does not show whether better ranking leads to better generated answers. All regulations came from one portal, each query was about a single regulation, and each configuration ran once. The queries were LLM-generated and were not validated by a legal expert, so scores may be different on real user queries.",
    ],
  },
};
