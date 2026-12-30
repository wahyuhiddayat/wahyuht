/** Content of the tebei project page. Figures come from the slides and the saved evaluation results in the project's repository. */
export const tebeiData = {
  path: "/projects/tebei",
  title: "tebei: Finding Photos From a Description",
  metaDescription:
    "A search engine that finds a photo among 31,783 from a description in English or Indonesian, chosen by comparing 26 setups.",
  lead: "tebei searches 31,783 photos by what is in them, from a description in English or Indonesian or from another photo. I compared 26 setups, and one image model on its own matched the best score.",
  byline: "Group project at Universitas Indonesia, 2026",
  links: [
    { label: "Source code", url: "https://github.com/wahyuhiddayat/tebei" },
    { label: "Slides (PDF)", url: "/slides/tebei-slides.pdf" },
  ],
  screenshot: {
    src: "/images/projects/tebei-text-search.webp",
    alt: "Results for the search couple in nature, shown as a loose pile of numbered photo prints with handwritten captions above the search box",
    caption: "A search for “couple in nature”. The best matches lie on top of the pile, numbered from 1.",
  },
  problem: {
    title: "The Problem",
    paragraphs: [
      "People remember a photo by who was there and what was happening. The computer only knows a name like IMG_3043.jpg, and most photos have no caption to search in.",
      "The search has to look at the photo itself. Other common techniques, such as matching words in captions or reordering the results, could improve it further, but each one also takes time. I wanted to know which were worth it.",
    ],
  },
  approach: {
    title: "How I Tested It",
    paragraphs: [
      "Flickr30k has five human descriptions for each photo. One description became the query, was removed from the index, and counted as solved only if its own photo came back. I scored 26 combinations of three image models and three extra techniques this way, on the same 1,000 practice queries.",
      "I set the rule first. A setup had to answer within one second and score within two points of the best, and the simplest one left would win.",
    ],
  },
  results: {
    title: "What Was Worth Keeping",
    paragraphs: [
      "The extra techniques helped the older model, CLIP, but added nothing to SigLIP 2, so I left them out. On 1,000 new descriptions, tebei put the right photo in the top 10 for 74.8%, and 95% of searches finish within 0.09 seconds on a CPU.",
    ],
  },
  techniqueComparison: {
    caption: "How often SigLIP 2 puts the right photo in the top 10 of the practice queries, with and without the extra techniques, and its search time.",
    scaleMaximum: 100,
    values: [
      { name: "SigLIP 2 alone", value: 71.0, label: "71.0%, 0.09 s", isEmphasized: true },
      { name: "With keyword search", value: 71.0, label: "71.0%, 0.29 s" },
      { name: "With Rocchio feedback", value: 67.9, label: "67.9%, 0.10 s" },
      { name: "With a reranker", value: 70.8, label: "70.8%, 2.14 s" },
    ],
  },
  harderSearches: {
    title: "Harder Searches",
    paragraphs: [
      "Real photo collections rarely have captions, so I removed them from half of the photos. SigLIP 2 only looks at the photo and kept its 71.0%, while CLIP with keyword search fell to 47.1%.",
      "It understands English better than Indonesian. The same queries in Indonesian scored 52.0%, and a small translation model on the same machine brings that up to 61.4%.",
    ],
  },
  app: {
    title: "The App",
    paragraphs: [
      "People search for memories, so I designed the app to feel like going through a box of old photos. A photo can also be the search.",
      "Several copies of the app can also share the work. In a test with 50 simulated users on one machine, three copies answered twice as many searches as one.",
    ],
  },
  photoSearchScreenshot: {
    src: "/images/projects/tebei-photo-results.webp",
    alt: "Results similar to an uploaded picture, mostly people on snowy mountains",
    caption: "Searching with a photo of two people in front of snowy mountains.",
  },
  limitations: {
    title: "Limitations",
    paragraphs: [
      "A short description such as “People sitting in a park” fits many photos, but the test accepts one, so the scores compare setups and do not say how satisfied a person would be. Every score comes from one dataset, and descriptions of up to eight words scored lowest, so short searches are the weak spot.",
      "The app has no public address, so real users have not tried it.",
    ],
  },
};
