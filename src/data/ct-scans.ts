/** Content of the CT scan project page. Every figure comes from the slides in `public/slides/`. */
export const ctScansData = {
  path: "/projects/recognizing-organs-in-ct-scans",
  title: "Recognizing Organs in CT Scans",
  metaDescription:
    "A group project that trained seven neural networks from scratch to name 11 organs in CT images, and looked into why a high validation score did not hold on new scans.",
  lead: "Our team trained seven neural networks from scratch to name 11 organs in small CT images. I built the baseline and ResNet-34, which scored highest and placed us 2nd of 6 teams, although its score fell on scans from a different source.",
  facts: [
    { label: "Type", value: "Group project, Universitas Indonesia" },
    { label: "Year", value: "2025" },
    { label: "My Part", value: "Simple CNN, ResNet-34, settings search, and shortcut test" },
    { label: "Tools", value: "Python, PyTorch, Optuna" },
  ],
  links: [{ label: "View slides (PDF)", url: "/slides/ct-scan-slides.pdf" }],
  headline: [
    {
      title: "ResNet-34 on Three Sets of Images",
      note: "Macro F1, the average score of the 11 organs. A score of 1 is perfect.",
      scaleMaximum: 1,
      values: [
        { name: "Our validation images", value: 0.9744, label: "0.974" },
        { name: "Public part of the class competition", value: 0.9627, label: "0.963" },
        { name: "Final test of the competition", value: 0.8964, label: "0.896", isEmphasized: true },
      ],
    },
    {
      title: "What ResNet-34 Got Wrong",
      note: "Its 206 mistakes on 12,294 validation images.",
      scaleMaximum: 206,
      values: [
        { name: "Right organ, wrong side", value: 141, label: "141", isEmphasized: true },
        { name: "Another organ", value: 65, label: "65" },
      ],
    },
  ],
  problem: [
    "Each image shows one organ from one of three directions, so the same kidney can look very different from above and from the side. Left and right organs, on the other hand, look almost the same.",
    "The course asked for networks trained from scratch, without weights learned from other images. We had 61,468 labeled images, with almost five times as many livers as right femurs, so we compared networks by macro F1, which counts every organ equally.",
  ],
  steps: [
    {
      title: "Start With a Baseline",
      description:
        "I trained a simple network with three convolution layers. It already reached 0.961, which set the score that a more advanced network had to beat.",
    },
    {
      title: "Tune and Train ResNet-34",
      description:
        "I used Optuna to try five combinations of settings in short runs, then trained the best one for 50 epochs. It reached 0.974.",
    },
    {
      title: "Remove the Shortcuts",
      description:
        "ResNet is known for the shortcuts between its layers. Without them, training took 15 epochs instead of 6 to pass 0.90, but the best scores were almost equal.",
    },
  ],
  networksIntro:
    "Newer designs added only about 0.01 to the simple baseline. AlexNet, the largest of these five, scored below it.",
  networks: {
    title: "Best Validation Score of Each Network",
    note: "Macro F1. The two highlighted networks are mine.",
    scaleMaximum: 1,
    values: [
      { name: "ResNet-34", value: 0.9744, label: "0.974", isEmphasized: true },
      { name: "DenseNet-201", value: 0.9717, label: "0.972" },
      { name: "EfficientNet-B0", value: 0.9623, label: "0.962" },
      { name: "Simple CNN", value: 0.9608, label: "0.961", isEmphasized: true },
      { name: "AlexNet", value: 0.9464, label: "0.946" },
    ],
  },
  sides: {
    paragraph:
      "Two thirds of ResNet-34's mistakes named the right organ on the wrong side, mostly the femurs. All five networks we compared in detail had the same problem, so choosing another design would not solve it.",
    pairs: [
      { organ: "Femur", mistakes: "96 mixed up" },
      { organ: "Kidney", mistakes: "39 mixed up" },
      { organ: "Lung", mistakes: "6 mixed up" },
    ],
    source: "Example images from the course dataset, which matches MedMNIST v2 and its LiTS scans.",
  },
  scoreDrop: [
    "All six teams in the class competition lost between 0.05 and 0.10 on the final test. The image counts match a public dataset, MedMNIST, whose test images come from a separate collection of scans.",
    "Our validation images came from the same collection as the training images, probably even the same patients. They showed how well a network handles familiar scans, not new ones. Next time I would keep whole scans out of training.",
  ],
  limitations: [
    {
      title: "One Run per Network",
      description: "Each main setup was trained once. Small gaps, such as 0.003 between ResNet-34 and DenseNet-201, may be chance.",
    },
    {
      title: "Different Training Settings",
      description: "Each of us chose our own settings, so the scores compare complete setups and not the network designs alone.",
    },
    {
      title: "Not for Medical Use",
      description: "This was a course project on small, cropped images. It names an organ and says nothing about a patient's health.",
    },
  ],
};
