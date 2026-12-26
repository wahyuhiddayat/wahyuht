import BarComparison from "@/components/BarComparison";
import { METHOD_NAMES, type MethodComparison, type RetrievalMethod } from "@/data/thesis";

const BAR_COLORS: Record<RetrievalMethod, string> = {
  vectorless: "bg-vectorless",
  vector: "bg-vector",
  keyword: "bg-muted",
};

/** Compares retrieval methods on one measure; each method keeps its color in every chart. */
export default function MethodBars({ values, ...comparison }: MethodComparison) {
  return (
    <BarComparison
      {...comparison}
      values={values.map(({ method, value, label }) => ({
        name: METHOD_NAMES[method],
        value,
        label,
        barColor: BAR_COLORS[method],
      }))}
    />
  );
}
