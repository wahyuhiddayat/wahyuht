/** Content of the retail project page. Figures come from the paper, README, and store plan in the project's repository. */
export const retailData = {
  path: "/projects/retail-market-basket-analysis",
  title: "Anomaly Detection in Customer Purchasing Patterns",
  metaDescription:
    "A group project that segments the customers of a UK online gift shop, mines association rules in each segment, and looks for the anomalous and the reliable ones.",
  byline: "Group project for the Data Mining course at the Faculty of Computer Science, Universitas Indonesia (2025)",
  lead: "Products that are often bought together can be used for bundles and recommendations, but buying patterns differ between customer groups. We segmented the customers of a UK online gift shop, and I mined association rules in each segment. We then looked for rules that are anomalous within their segment and rules that are reliable enough for marketing. I handled the data preparation and rule mining, and we worked on the rest as a team.",
  links: [
    { label: "Store plan", url: "https://wahyuhiddayat.github.io/anomaly-detection-in-customer-purchasing-pattern/dashboard/" },
    {
      label: "Paper (PDF)",
      url: "https://github.com/wahyuhiddayat/anomaly-detection-in-customer-purchasing-pattern/blob/main/paper/main.pdf",
    },
    {
      label: "Source code",
      url: "https://github.com/wahyuhiddayat/anomaly-detection-in-customer-purchasing-pattern",
    },
  ],
  picture: {
    src: "/images/projects/store-plan-frequent.webp",
    alt: "Illustrated store plan with product shelves, where yellow routes connect seven product pairs that stand out among frequent buyers, such as jumbo bag and lunch bag",
    caption: "This store plan shows the results for the Frequent segment. The yellow routes connect the products in each anomalous pair.",
  },
  problem: {
    title: "The Problem",
    paragraphs: [
      "The dataset covers about one year of orders from a UK online shop that sells gifts, and many of its customers are wholesalers. Spending is highly concentrated. After cleaning, the three smallest customer segments held about 8% of the 4,319 registered customers but 52% of the spending.",
      "Mining all customers together would hide the differences between them, so we analyzed each segment separately. The dataset also has no anomaly labels, so anomalies had to be found from the patterns themselves.",
    ],
  },
  approach: {
    title: "What We Did",
    paragraphs: [
      "I prepared the 541,909 rows of data and matched 7,234 cancellations to their original purchases. One customer, for example, canceled a £168,470 purchase after 12 minutes and would otherwise have ranked fourth by spending. I also grouped the products into 259 categories, so teacups in different colors count as the same item.",
      "We followed CRISP-DM, a standard process for data mining projects. The analysis had three steps:",
    ],
  },
  steps: [
    {
      name: "Segmentation",
      explanation: "We used K-Means to group customers into five segments by recency, frequency, and monetary value (RFM).",
    },
    {
      name: "Association rule mining",
      explanation:
        "I used FP-Growth to find products that are often bought together in four of the segments. I left out the fifth because it has only three customers.",
    },
    {
      name: "Anomaly detection",
      explanation:
        "We used Isolation Forest and Local Outlier Factor (LOF) to compare each rule with the others in its segment. We treated a rule as anomalous only if both methods flagged it.",
    },
  ],
  thresholds: "To choose the rule thresholds, I mined rules from half of the customers and checked whether they held for the other half.",
  reliablePairs: {
    title: "Reliable Product Pairs",
    paragraphs: [
      "I found 1,275 rules. In the three largest segments, 95% to 100% of the rules also held for customers they were not mined from.",
      "For marketing, we kept only rules that neither method flagged and that stayed stable when some product categories were randomly changed. These are the rules with the highest lift in each segment. Lift shows how many times more often two products are bought together than expected if they were unrelated.",
    ],
  },
  strongestRules: [
    { segment: "Casual Buyers", rule: "cake tin → storage tin (lift 3.41)" },
    { segment: "Inactive Customers", rule: "tissue → cake case (lift 3.34)" },
    { segment: "Frequent Mid-to-High Value", rule: "plate → bowl (lift 3.08)" },
    { segment: "Loyal High-Value", rule: "tin → cushion (lift 4.10)" },
  ],
  anomalousPairs: {
    title: "Anomalous Product Pairs",
    paragraphs: [
      "Both methods flagged 47 rules, which cover 29 of the 793 product pairs. Of these pairs, 21 were anomalous in only one segment. A bag and a lunch bag, for example, appear together in 5.6% of invoices from inactive customers, which is normal for that segment. Among frequent customers the figure is 12.0%, and the pair was flagged.",
      "An anomaly here is a rule that differs from the rest of its segment, so it is not necessarily an error. Some pairs were flagged because they are bought together very often, and most because the two products are unusually closely linked. Each one should be reviewed before it is used in a promotion.",
    ],
  },
  demo: [
    {
      src: "/images/projects/store-plan-pair-detail.webp",
      alt: "Store plan with one route highlighted between Christmas decoration and decoration, beside a panel saying both appear in 11.9% of casual buyers' invoices against a median of 4.2%",
      caption: "Opening a pair shows how often it is bought and why it was flagged.",
    },
    {
      src: "/images/projects/store-plan-comparison.webp",
      alt: "Table of product pairs with their share of invoices in the casual, inactive, frequent, and loyal segments, where flagged shares are yellow",
      caption: "This table compares each pair across segments. Yellow marks the segments where it was flagged.",
    },
  ],
  limitations: {
    title: "Limitations",
    paragraphs: [
      "Without anomaly labels, we could not measure how accurate the detection is. The Loyal segment has only 19 customers, so its rules may not apply to others. I did not check the category of every product by hand. We also have not tested whether promoting these pairs increases sales, or tried the store plan with retail users.",
    ],
  },
};
