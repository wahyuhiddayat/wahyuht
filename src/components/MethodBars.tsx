import { METHOD_NAMES, type MethodComparison, type RetrievalMethod } from "@/data/thesis";

const BAR_COLORS: Record<RetrievalMethod, string> = {
  vectorless: "bg-vectorless",
  vector: "bg-vector",
  keyword: "bg-muted",
};

/** Compares retrieval methods on one measure, with a named and labeled bar for each. */
export default function MethodBars({ title, note, scaleMaximum, values }: MethodComparison) {
  return (
    <figure className="border-t border-hairline pt-6">
      <figcaption>
        <h3>{title}</h3>
        <p className="mt-1 text-sm text-muted">{note}</p>
      </figcaption>
      <ul className="mt-6 space-y-5">
        {values.map(({ method, value, label }) => (
          <li key={method}>
            <span className="text-sm text-ink">{METHOD_NAMES[method]}</span>
            {/* The right padding keeps room for the value beside a full-width bar */}
            <span className="mt-1.5 flex items-center pr-20">
              <span
                aria-hidden="true"
                className={`h-4 shrink-0 rounded-r ${BAR_COLORS[method]}`}
                style={{ width: `${(value / scaleMaximum) * 100}%`, minWidth: "2px" }}
              />
              <span className="ml-2.5 whitespace-nowrap font-medium leading-4 text-ink">{label}</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
