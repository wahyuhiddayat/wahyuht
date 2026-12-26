/** Content of the tebei project page. Figures come from the slides and the saved evaluation results in the project's repository. */
export const tebeiData = {
  path: "/projects/tebei",
  title: "tebei: Finding Photos From a Description",
  metaDescription:
    "A search engine that finds a photo among 31,783 from a description in English or Indonesian, and the comparison of 26 setups that made it simpler and faster.",
  lead: "tebei searches 31,783 photos by what is in them, from a description in English or Indonesian or from another photo. After the course ended, I compared 26 setups, and one image model on its own matched the best score.",
  facts: [
    { label: "Type", value: "Group project, Universitas Indonesia" },
    { label: "Year", value: "2026" },
    { label: "My Part", value: "Search experiments, interface, and the setup for more users" },
    { label: "Tools", value: "Python, FastAPI, SigLIP 2, FAISS, Qdrant, Redis, Docker" },
  ],
  links: [
    { label: "Source code", url: "https://github.com/wahyuhiddayat/tebei" },
    { label: "View slides (PDF)", url: "/slides/tebei-slides.pdf" },
  ],
  screenshot: {
    src: "/images/projects/tebei-text-search.webp",
    alt: "Results for the search couple in nature, shown as a loose pile of numbered photo prints with handwritten captions above the search box",
    caption: "A search for “couple in nature”. The best matches lie on top of the pile, numbered from 1.",
  },
  photoSearch: {
    intro: "People search for memories, so I designed the app to feel like going through a box of old photos. A photo can also be the search.",
    screenshots: [
      {
        src: "/images/projects/tebei-photo-search.webp",
        alt: "Search by photo page with an uploaded picture of two people in front of snowy mountains",
        caption: "Searching with a photo, which is not saved.",
      },
      {
        src: "/images/projects/tebei-photo-results.webp",
        alt: "Results similar to the uploaded picture, mostly people on snowy mountains",
        caption: "The results have similar mountain scenes.",
      },
    ],
  },
  headline: [
    {
      title: "Right Photo in the Top 10",
      note: "Recall@10 on 1,000 test descriptions that were not used to choose the setup.",
      scaleMaximum: 100,
      values: [
        { name: "Course version", value: 47.7, label: "47.7%" },
        { name: "Current version", value: 74.8, label: "74.8%", isEmphasized: true },
      ],
    },
    {
      title: "Search Time",
      note: "95% of searches finish within this time on a CPU.",
      scaleMaximum: 2.54,
      values: [
        { name: "Course version", value: 2.54, label: "2.54 s" },
        { name: "Current version", value: 0.09, label: "0.09 s", isEmphasized: true },
      ],
    },
  ],
  problem: [
    "People remember a photo by who was there and what was happening. The computer only knows a name like IMG_3043.jpg, and most photos have no caption to search in.",
    "Our course version stacked several techniques to deal with this. It took more than two seconds per search on a CPU, and we had not measured which parts were worth it.",
  ],
  steps: [
    {
      title: "Ask Questions With Known Answers",
      description:
        "Flickr30k has five human descriptions for each photo. One description became the query, was removed from the index, and counted as solved only if its own photo came back.",
    },
    {
      title: "Compare Every Combination",
      description:
        "I scored all 26 combinations of three image models, keyword search (BM25), Rocchio feedback, and a reranker on the same 1,000 practice queries.",
    },
    {
      title: "Set the Rule First",
      description:
        "A setup had to answer within one second and score within two points of the best. The simplest one left would win, then take the final test once.",
    },
  ],
  resultsIntro:
    "The extra techniques helped the older model, CLIP, but added nothing to SigLIP 2. I removed them, which left a system that is both simpler and faster.",
  techniqueComparisons: [
    {
      title: "Adding Techniques to SigLIP 2",
      note: "Recall@10 on the practice queries, with search time.",
      scaleMaximum: 100,
      values: [
        { name: "Alone", value: 71.0, label: "71.0%, 0.09 s", isEmphasized: true },
        { name: "With BM25", value: 71.0, label: "71.0%, 0.29 s" },
        { name: "With Rocchio", value: 67.9, label: "67.9%, 0.10 s" },
        { name: "With a reranker", value: 70.8, label: "70.8%, 2.14 s" },
      ],
    },
    {
      title: "Adding Techniques to CLIP",
      note: "The same queries with the image model from the course version.",
      scaleMaximum: 100,
      values: [
        { name: "Alone", value: 49.1, label: "49.1%, 0.03 s" },
        { name: "With BM25", value: 64.1, label: "64.1%, 0.23 s" },
        { name: "With Rocchio", value: 45.6, label: "45.6%, 0.04 s" },
        { name: "With a reranker", value: 65.8, label: "65.8%, 2.21 s" },
      ],
    },
  ],
  harderSearches: [
    {
      paragraph:
        "Real photo collections rarely have captions, so I removed them from half of the photos. SigLIP 2 only looks at the photo and kept its score, while setups that read captions fell.",
      comparison: {
        title: "Half of the Photos Without Captions",
        note: "Recall@10 on the practice queries.",
        scaleMaximum: 100,
        values: [
          { name: "SigLIP 2", value: 71.0, label: "71.0%", isEmphasized: true },
          { name: "CLIP with BM25", value: 47.1, label: "47.1%" },
          { name: "BM25", value: 31.1, label: "31.1%" },
        ],
      },
    },
    {
      paragraph:
        "SigLIP 2 understands English better than Indonesian. A small translation model on the same machine wins back about half of the difference.",
      comparison: {
        title: "Searching in Indonesian",
        note: "The same practice queries in both languages.",
        scaleMaximum: 100,
        values: [
          { name: "English", value: 71.0, label: "71.0%" },
          { name: "Indonesian, translated first", value: 61.4, label: "61.4%", isEmphasized: true },
          { name: "Indonesian, not translated", value: 52.0, label: "52.0%" },
        ],
      },
    },
  ],
  scaling: {
    paragraphs: [
      "One copy of the app answers one search at a time. I set up several copies behind nginx, with Qdrant holding the photo vectors and Redis counting requests, so a photo uploaded to one copy can be found from all of them.",
      "Three copies answered twice as many searches as one, not three times as many, probably because they shared the same four processors. When one copy was stopped during a test, no search failed.",
    ],
    comparison: {
      title: "Searches per Second",
      note: "With 50 simulated users on one machine.",
      scaleMaximum: 17.7,
      values: [
        { name: "One copy", value: 8.7, label: "8.7" },
        { name: "Three copies", value: 17.7, label: "17.7", isEmphasized: true },
      ],
    },
  },
  limitations: [
    {
      title: "Only One Photo Counts",
      description:
        "A short description such as “People sitting in a park” fits many photos, but the test accepts one. The scores compare setups and do not say how satisfied a person would be.",
    },
    {
      title: "One Dataset",
      description:
        "Every score comes from Flickr30k, with descriptions written by people looking at the photo. Descriptions of up to eight words scored lowest, so short searches are the weak spot.",
    },
    {
      title: "Not Online",
      description: "The app runs on a laptop or as several copies on one machine, but it has no public address, so real users have not tried it.",
    },
  ],
};
