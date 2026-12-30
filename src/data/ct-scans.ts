/** Content of the CT scan project page. Every figure comes from the slides in `public/slides/`. */
export const ctScansData = {
  path: "/projects/recognizing-organs-in-ct-scans",
  title: "Recognizing Organs in CT Scans",
  metaDescription:
    "A group project that trained seven neural networks from scratch to name 11 organs in CT images, and looked into why a high validation score did not hold on new scans.",
  lead: "Our team trained seven neural networks from scratch to name 11 organs in small CT images. I built the baseline and ResNet-34, which scored highest and placed us 2nd of 6 teams, although its score fell on scans from a different source.",
  byline: "Group project at Universitas Indonesia, 2025",
  links: [{ label: "Slides (PDF)", url: "/slides/ct-scan-slides.pdf" }],
  problem: {
    title: "The Problem",
    paragraphs: [
      "Each image shows one organ from one of three directions, so the same kidney can look very different from above and from the side. Left and right organs, on the other hand, look almost the same.",
      "The course asked for networks trained from scratch, without weights learned from other images. We had 61,468 labeled images, with almost five times as many livers as right femurs, so we compared networks by macro F1, which counts every organ equally.",
    ],
  },
  approach: {
    title: "What I Did",
    paragraphs: [
      "I started with a simple network with three convolution layers. It already reached 0.961, which set the score to beat. Then I used Optuna to try five combinations of settings for ResNet-34 and trained the best one for 50 epochs, which reached 0.974.",
      "ResNet is known for the shortcuts between its layers, so I also trained it without them. It took 15 epochs instead of 6 to pass 0.90, but the best scores were almost equal. The newer networks my teammates trained did not beat it either.",
    ],
  },
  sides: {
    title: "Left or Right",
    paragraphs: [
      "Of ResNet-34's 206 mistakes on our validation images, 141 named the right organ on the wrong side, mostly the femurs. All five networks we compared in detail had the same problem, so choosing another design would not solve it.",
    ],
  },
  sidePairs: {
    organs: ["Femur", "Kidney", "Lung"],
    caption:
      "Each organ with its left side first. ResNet-34 mixed up 96 femurs, 39 kidneys, and 6 lungs. The images come from the course dataset, which matches MedMNIST v2 and its LiTS scans.",
  },
  scoreDrop: {
    title: "Why the Score Fell",
    paragraphs: [
      "All six teams in the class competition lost between 0.05 and 0.10 on the final test. The image counts match a public dataset, MedMNIST, whose test images come from a separate collection of scans.",
      "Our validation images came from the same collection as the training images, probably even the same patients. They showed how well a network handles familiar scans, not new ones. Next time I would keep whole scans out of training.",
    ],
  },
  scores: {
    caption: "Macro F1 of ResNet-34 on three sets of images. A score of 1 is perfect.",
    scaleMaximum: 1,
    values: [
      { name: "Our validation images", value: 0.9744, label: "0.974" },
      { name: "Public part of the test", value: 0.9627, label: "0.963" },
      { name: "Final test", value: 0.8964, label: "0.896", isEmphasized: true },
    ],
  },
  limitations: {
    title: "Limitations",
    paragraphs: [
      "Each main setup was trained once, and each of us chose our own settings. Small gaps between networks may be chance, and the scores compare complete setups rather than the designs alone.",
      "This was a course project on small, cropped images. It names an organ and says nothing about a patient's health.",
    ],
  },
};
