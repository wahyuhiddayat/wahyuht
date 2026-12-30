/** Content of the retail project page. Figures come from the paper, README, and store plan in the project's repository. */
export const retailData = {
  path: "/projects/retail-market-basket-analysis",
  title: "Anomaly Detection in Customer Purchasing Patterns",
  metaDescription:
    "A group project on which products an online gift shop's customers buy together, which of those pairs are unusual for their segment, and which hold up on other customers.",
  byline: "Group project at Universitas Indonesia, 2025",
  lead: "A pair of products that is unusual for occasional shoppers may be normal for wholesale buyers. Our team grouped the customers of an online gift shop, and I mined what each group buys together. We then looked for the pairs that stand out and the ones reliable enough for marketing.",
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
  screenshot: {
    src: "/images/projects/store-plan.webp",
    alt: "Illustrated store plan with product shelves, where yellow routes connect eight product pairs that are unusual for casual buyers",
    caption: "The results as a store plan. Yellow routes connect the pairs that are unusual for casual buyers.",
  },
  problem: {
    title: "The Problem",
    paragraphs: [
      "The data covers one year of orders at a UK online shop that sells gifts, and many of its customers are wholesalers. After cleaning, 4,319 registered customers were left. The three smallest segments hold about 8% of them, but 52% of the spending.",
      "Looking for product pairs across all of them at once would blur those differences, so every segment is compared only with itself.",
    ],
  },
  approach: {
    title: "What We Did",
    paragraphs: [
      "I prepared the 541,909 records. I matched 7,234 cancellations to their original orders, because one customer had canceled a £168,470 purchase after twelve minutes and would have looked like a top spender. I also sorted the products into 259 categories, so that teacups in different colors count as the same item.",
      "The team used K-means to split customers into five segments by how recently, how often, and how much they buy. I ran FP-Growth on four of them, since the fifth has only three customers. I chose the thresholds by mining rules from half of the customers and checking them on the other half.",
      "Isolation Forest and Local Outlier Factor then looked for rules that differ from the rest of their segment.",
    ],
  },
  results: {
    title: "What Sells Together",
    paragraphs: [
      "I found 1,275 rules. In the three largest segments, 95% to 100% of them also held for customers they were not mined from. These are the strongest ones per segment that were stable and not flagged as unusual.",
    ],
  },
  combinations: [
    { pair: "Cake tin, then storage tin", segment: "Casual Buyers", strength: "3.4 times the usual rate" },
    { pair: "Tissue, then cake case", segment: "Inactive Customers", strength: "3.3 times the usual rate" },
    { pair: "Plate, then bowl", segment: "Frequent Mid-to-High Value", strength: "3.1 times the usual rate" },
    { pair: "Tin, then cushion", segment: "Loyal High-Value", strength: "4.1 times the usual rate" },
  ],
  anomalies: {
    title: "What Stands Out",
    paragraphs: [
      "Both methods agreed on 47 rules. Whether a pair stands out depends on who is buying. A bag with a lunch bag is normal for inactive customers, at 5.6% of their orders, but unusual for frequent ones, at 12.0%.",
      "Unusual does not mean wrong. Many flagged pairs are simply very popular, so the list is a starting point for a manual review.",
    ],
  },
  limitations: {
    title: "Limitations",
    paragraphs: [
      "The data does not say which purchases are truly unusual, so we could not measure how accurate the detection is. The loyal segment has only 19 customers, and its rules may not apply to others.",
      "Not every product category was checked by hand, and nobody has tested whether promoting these pairs raises sales.",
    ],
  },
};
