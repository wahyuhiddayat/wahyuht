export type ComparedValue = {
  name: string;
  value: number;
  /** The value as printed at the end of its bar. */
  label: string;
  /** Draws the bar in ink instead of gray, for the value the chart is about. */
  isEmphasized?: boolean;
  /** Tailwind background class for values that own a color; replaces the gray or ink bar. */
  barColor?: string;
};

export type BarComparisonProps = {
  title: string;
  note: string;
  /** The value that fills the whole bar width. */
  scaleMaximum: number;
  values: ComparedValue[];
};

/** Compares a few values on one measure, with a named and labeled bar for each. */
export default function BarComparison({ title, note, scaleMaximum, values }: BarComparisonProps) {
  return (
    <figure>
      <figcaption>
        <h3>{title}</h3>
        <p className="mt-1 text-sm text-muted">{note}</p>
      </figcaption>
      <ul className="mt-5 space-y-4">
        {values.map(({ name, value, label, isEmphasized, barColor = isEmphasized ? "bg-ink" : "bg-muted" }) => (
          <li key={name}>
            <span className="text-sm text-ink">{name}</span>
            {/* The right padding keeps room for the value beside a full-width bar */}
            <span className="mt-1.5 flex items-center pr-32">
              <span
                aria-hidden="true"
                className={`h-4 shrink-0 rounded-r ${barColor}`}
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
