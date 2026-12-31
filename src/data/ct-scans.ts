/** Content of the CT scan project page. Every figure comes from the slides in `public/slides/`. */
export const ctScansData = {
  path: "/projects/recognizing-organs-in-ct-scans",
  title: "Recognizing Organs in CT Scans",
  metaDescription:
    "A group project that trained seven neural networks from scratch to recognize 11 organs in CT images, and looked into why the score dropped on the final test.",
  byline: "Group project for the Deep Learning course at the Faculty of Computer Science, Universitas Indonesia (2025)",
  lead: "We trained seven neural networks from scratch to recognize 11 organs in small CT images. I built the baseline CNN and ResNet-34, which had the highest score of our networks and placed our team 2nd of 6 in the class Kaggle competition. Its macro F1 dropped from 0.974 on validation to 0.896 on the final test, probably because the test scans came from a different source.",
  links: [{ label: "Slides (PDF)", url: "/slides/ct-scan-slides.pdf" }],
  picture: {
    src: "/images/projects/ct-scan-sides.webp",
    alt: "CT images of a left and right femur, kidney, and lung. ResNet-34 mixed up the sides of 96 femurs, 39 kidneys, and 6 lungs, which is 141 of its 206 mistakes",
    caption:
      "Left and right organs look almost the same, and most of ResNet-34's validation mistakes confuse the two sides. The image counts in the course dataset match MedMNIST v2, which was cropped from the LiTS CT scans.",
  },
  problem: {
    title: "The Problem",
    paragraphs: [
      "Each image shows one organ from one of three viewing directions (axial, coronal, or sagittal). The same kidney can look very different in each direction, while a left and a right kidney look almost the same.",
      "The course required every network to be trained from scratch, without pretrained weights. We had 61,468 labeled images, with almost five times as many of the liver as of the right femur. We therefore compared the networks by macro F1, which gives every organ equal weight.",
    ],
  },
  approach: {
    title: "What We Did",
    paragraphs: [
      "We used the same split for every network, with 80% of the images for training and 20% for validation. My teammates trained AlexNet, MMCAlexNet, DenseNet-121, DenseNet-201, and EfficientNet-B0.",
      "I started with a simple CNN with three convolution layers as the baseline, and it reached a macro F1 of 0.961. For ResNet-34, I used Optuna to test five combinations of hyperparameters and trained the best one for 50 epochs. It reached 0.974, the highest validation score of all seven networks.",
      "I also ran an ablation study on the shortcut connections in ResNet-34. Without them, the network needed 15 epochs to pass 0.90, compared with 6 epochs with them. After 25 epochs, the best scores were almost equal at 0.953 without shortcuts and 0.952 with them. In this test, the shortcuts mainly made training faster.",
    ],
  },
  sides: {
    title: "Left and Right Mistakes",
    paragraphs: [
      "ResNet-34 made 206 mistakes on 12,294 validation images. In 141 of them, it named the right organ but the wrong side, and 96 of those were femurs. The other four networks we compared in detail also confused the left and right femurs more than any other pair, so switching between these networks would not solve the problem.",
    ],
  },
  scoreDrop: {
    title: "Why the Score Dropped",
    paragraphs: [
      "The Kaggle competition scored about 25% of the test images on a public leaderboard and the rest in the final test. All six teams scored 0.05 to 0.10 lower on the final test than on the public leaderboard.",
      "The likely reason is the source of the scans. The image counts match MedMNIST v2, where the validation images come from the same collection of CT scans as the training images and the test images come from a separate one. Our own validation images were also split from the training collection and probably included the same patients. Our validation score therefore did not show how well the networks handle scans from a new source. Next time, we would keep whole CT scans out of training for validation.",
    ],
  },
  scores: {
    caption: "The chart shows the macro F1 of ResNet-34 on three sets of images. A score of 1 means every image was named correctly.",
    scaleMaximum: 1,
    values: [
      { name: "Validation", value: 0.9744, label: "0.974" },
      { name: "Public leaderboard", value: 0.9627, label: "0.963" },
      { name: "Final test", value: 0.8964, label: "0.896", isEmphasized: true },
    ],
  },
  limitations: {
    title: "Limitations",
    paragraphs: [
      "Each main configuration was trained once, so small differences between networks may be due to chance. Each of us also chose our own training settings, so the scores compare complete configurations and cannot show the effect of the network design alone. The models only name the organ in a small, cropped image and do not detect disease.",
    ],
  },
};
