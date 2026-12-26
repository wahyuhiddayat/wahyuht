/** Content of the retail project page. Figures come from the report and the processed data in the project's repository. */
export const retailData = {
  path: "/projects/retail-market-basket-analysis",
  title: "Retail Market Basket Analysis",
  metaDescription:
    "A group project on what an online gift shop's customers buy together, mined with FP-Growth for five customer segments and shown in a Streamlit dashboard.",
  lead: "What do different customers of an online gift shop buy together? I mined product combinations for each of five customer segments, then built the dashboard that puts our team's segments, combinations, and anomalies in one place.",
  facts: [
    { label: "Type", value: "Group project, Universitas Indonesia" },
    { label: "Year", value: "2025" },
    { label: "My Part", value: "Product combinations and the dashboard" },
    { label: "Tools", value: "Python, pandas, FP-Growth, Streamlit, Plotly" },
  ],
  links: [
    { label: "Live demo", url: "https://outlier-data.streamlit.app/" },
    {
      label: "Source code",
      url: "https://github.com/wahyuhiddayat/anomaly-detection-in-customer-purchasing-pattern",
    },
  ],
  screenshot: {
    src: "/images/projects/anomaly-detection.png",
    alt: "Overview tab of the dashboard, with totals for customers, transactions, rules, and revenue above a daily revenue chart and a chart of customers by segment",
  },
  problem: [
    "The data covers one year of orders at a UK online shop that sells souvenirs and gifts. Some customers bought once as a guest, while others are wholesalers who spent hundreds of thousands of pounds.",
    "Looking for product combinations across all of them at once would blur those differences. A bundle that suits a casual buyer says little about what a wholesaler needs.",
  ],
  spending: {
    title: "A Few Customers Bring Much of the Revenue",
    note: "The three highest-spending segments together, 250 of 5,756 customers.",
    scaleMaximum: 100,
    values: [
      { name: "Share of customers", value: 4.3, label: "4.3%" },
      { name: "Share of revenue", value: 42.5, label: "42.5%", isEmphasized: true },
    ],
  },
  steps: [
    {
      title: "Group the Customers",
      description:
        "The team cleaned 541,909 records, then used K-means to split customers into five segments by how recently, how often, and how much they buy.",
    },
    {
      title: "Find What Sells Together",
      description:
        "I ran FP-Growth on each segment separately and tuned the minimum support and confidence for each one. It kept 11,988 rules, at most 5,000 per segment.",
    },
    {
      title: "Put It in One Place",
      description:
        "I built a Streamlit dashboard where the rules can be filtered by segment and strength, next to the unusual rules the team flagged with Isolation Forest and Local Outlier Factor.",
    },
  ],
  resultsIntro:
    "Matching sets came up again and again. The Regency tea range leads in two segments, where most orders with one piece also include another.",
  combinations: [
    { segment: "Casual Buyers", customers: "3,552 customers", pair: "Spice tins, then cake tins", strength: "In 77% of orders with spice tins, 6 times the usual rate" },
    { segment: "Inactive Customers", customers: "1,954 customers", pair: "Roses Regency, then Regency teacup", strength: "In 75% of orders with Roses Regency, 11 times the usual rate" },
    { segment: "Frequent Mid-to-High Value", customers: "236 customers", pair: "Roses Regency, then Regency teacup", strength: "In 82% of orders with Roses Regency, 17 times the usual rate" },
    { segment: "Loyal High-Value", customers: "9 customers", pair: "Babushka notebook, then drawer knob, bag, and tin", strength: "In 46% of orders with the notebook, 4 times the usual rate" },
    { segment: "VIP and Wholesale", customers: "5 customers", pair: "Baking items and Regency cake stand, then Roses Regency and napkins", strength: "In every order with the first two, but only about 6 orders had them" },
  ],
  limitations: [
    {
      title: "Not Every Order Was Mined",
      description:
        "To keep the runs manageable, the two segments with the most orders used only their first 1,000 orders. Combinations that sell later in the year may be missing.",
    },
    {
      title: "Two Very Small Segments",
      description: "The top two segments have nine and five customers, so their combinations describe those few buyers rather than a wider group.",
    },
    {
      title: "Not Tried in a Shop",
      description: "The combinations are candidates for bundles and cross-selling. Nobody has tested whether promoting them raises sales.",
    },
  ],
};
