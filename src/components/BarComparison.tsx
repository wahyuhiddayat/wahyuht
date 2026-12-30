export type BarComparisonProps = {
  /** What is measured and on what, shown under the bars. */
  caption: string;
  /** The value that fills the whole bar width. */
  scaleMaximum: number;
  values: {
    name: string;
    value: number;
    /** The value as printed at the end of its bar. */
    label: string;
    /** Draws the bar in ink instead of gray, for the value the chart is about. */
    isEmphasized?: boolean;
  }[];
};

/** Compares a few values on one measure with thin labeled bars and a caption, like the photos have. */
export default function BarComparison({ caption, scaleMaximum, values }: BarComparisonProps) {
  return (
    <figure className="text-sm">
      <ul className="space-y-3">
        {values.map(({ name, value, label, isEmphasized }) => (
          <li key={name} className="sm:grid sm:grid-cols-[13rem_1fr] sm:items-center">
            <span>{name}</span>
            {/* The right padding keeps room for the value beside a full-width bar */}
            <span className="flex items-center pr-28">
              <span
                aria-hidden="true"
                className={`h-2 shrink-0 ${isEmphasized ? "bg-ink" : "bg-muted/60"}`}
                style={{ width: `${(value / scaleMaximum) * 100}%` }}
              />
              <span className="ml-2.5 whitespace-nowrap tabular-nums">{label}</span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 max-w-[30rem] leading-snug text-muted">{caption}</figcaption>
    </figure>
  );
}
