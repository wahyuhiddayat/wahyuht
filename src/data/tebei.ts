/** Content of the tebei project page. Figures come from the slides and the saved evaluation results in the project's repository. */
export const tebeiData = {
  path: "/projects/tebei",
  title: "tebei: Finding Photos From a Description",
  metaDescription:
    "A search app that finds a photo among 31,783 from a description in English or Indonesian, or from another photo, chosen by comparing 26 search configurations.",
  byline: "Group project for the Information Retrieval course at the Faculty of Computer Science, Universitas Indonesia (2026)",
  lead: "tebei is a search app for 31,783 photos. It takes a description in English or Indonesian, or another photo, and finds the closest matches by their visual content. We compared 26 search configurations to choose the one behind the app. SigLIP 2, a model that embeds text and photos in the same vector space, tied for the best score without any added technique.",
  links: [
    { label: "Source code", url: "https://github.com/wahyuhiddayat/tebei" },
    { label: "Slides (PDF)", url: "/slides/tebei-slides.pdf" },
  ],
  picture: {
    src: "/images/projects/tebei-search.webp",
    alt: "Results for the search couple in nature in tebei, shown as a loose pile of numbered photo prints with handwritten captions",
    caption: "This is a search for “couple in nature” in tebei. The photo marked 1 is the best match.",
  },
  problem: {
    title: "The Problem",
    paragraphs: [
      "People remember a photo by who was there and what was happening. The computer only has a file name like IMG_3043.jpg, and most photos have no caption to search. The search therefore has to work on the photo itself.",
      "Other common retrieval techniques, such as keyword search on captions or reranking, could improve the results, but each one adds latency. We wanted to know which were worth adding.",
    ],
  },
  approach: {
    title: "How We Tested It",
    paragraphs: [
      "We compared three image models (CLIP, CLIP LAION, and SigLIP 2) and three techniques that can be added to them:",
    ],
  },
  techniques: [
    "BM25 matches the words in the query with the photo captions.",
    "Rocchio feedback adjusts the query based on the first results and searches again.",
    "A reranker reads the captions of the top results and reorders them.",
  ],
  testSetup: [
    "With BM25 also tested without an image model, this gave 26 valid configurations.",
    "The test data came from Flickr30k, a public dataset where people wrote five descriptions for each photo. We used one description as the query and removed it from the index. The search was correct if the photo it described appeared in the top 10, which is measured as Recall@10. Every configuration ran on the same 1,000 development queries.",
    "We set the selection rule before looking at the results. A configuration had to respond within one second and score less than two points below the best. Among those that passed, we would choose the one with the fewest techniques.",
  ],
  results: {
    title: "Results",
    paragraphs: [
      "SigLIP 2 alone was the simplest configuration that passed. None of the techniques raised its score, although BM25 and the reranker helped the older CLIP model. On 1,000 held-out test queries, SigLIP 2 reached a Recall@10 of 74.8% and ranked the right photo first for 43.6%. On a CPU, 95% of searches finished within 0.09 seconds.",
    ],
  },
  techniqueComparison: {
    caption:
      "The chart shows Recall@10 on the 1,000 development queries for SigLIP 2 alone and with each technique added. The time next to each score is the 95th percentile latency.",
    scaleMaximum: 100,
    values: [
      { name: "SigLIP 2 alone", value: 71.0, label: "71.0%, 0.09 s", isEmphasized: true },
      { name: "With BM25", value: 71.0, label: "71.0%, 0.29 s" },
      { name: "With Rocchio feedback", value: 67.9, label: "67.9%, 0.10 s" },
      { name: "With a reranker", value: 70.8, label: "70.8%, 2.14 s" },
    ],
  },
  harderSearches: [
    "Many real photos have no caption, so we also tested the search with the captions removed from half of the photos. SigLIP 2 stayed at 71.0% because it uses only the photo. CLIP with BM25 dropped from 64.1% to 47.1%.",
    "Indonesian queries were harder. The same development queries scored 71.0% in English and 52.0% in Indonesian. Translating them to English first with a small local model raised the Indonesian score to 61.4%, so tebei includes this step.",
  ],
  app: {
    title: "The App",
    paragraphs: [
      "People often search for photos to find a memory, so we designed the app to feel like going through a box of old photos. Users can also search with a photo or upload a new one, which can be found in the very next search.",
      "The app can run as several copies that share the traffic. In a load test with 50 simulated users on one machine, three copies handled 17.7 searches per second, compared with 8.7 for one copy.",
    ],
  },
  /** Screens in the order a person meets them, without the text search that opens the page. */
  demo: [
    {
      src: "/images/projects/tebei-album.webp",
      alt: "Photo prints 13 to 20 of the search couple in nature, in four tidy columns with handwritten captions",
      caption: "The 12 best matches are in a loose pile, and the other 24 are in an album below.",
    },
    {
      src: "/images/projects/tebei-photo-search.webp",
      alt: "The search by photo page, with a photo of two people in black in front of snowy mountains and a button to find similar photos",
      caption: "Users can search with a photo.",
    },
    {
      src: "/images/projects/tebei-photo-results.webp",
      alt: "Results similar to the photo, mostly people on snowy mountains",
      caption: "The results show similar scenes.",
    },
    {
      src: "/images/projects/tebei-after-upload.webp",
      alt: "Results of the same photo search after the upload, with the uploaded photo as number 1",
      caption: "After the photo is uploaded, the same search ranks it first.",
    },
  ],
  limitations: {
    title: "Limitations",
    paragraphs: [
      "The test accepts only one right photo per query, but a short description such as “People sitting in a park” fits many photos. Some results counted as wrong may still look right to a person. Queries of up to eight words had the lowest Recall@10 at 59.9%, compared with 80.3% for queries of 15 words or more. All scores came from one dataset, and the app has not been deployed or tested with real users.",
    ],
  },
};
