interface Props {
  count: number;
  servings: { min: number; max: number };
  onChange: (count: number) => void;
  label: string;
  decreaseLabel: string;
  increaseLabel: string;
}

export default function ServingControl({ count, servings, onChange, label, decreaseLabel, increaseLabel }: Props) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label={label}>
      <span className="text-xs font-semibold text-ink/70">{label}</span>
      <button type="button" onClick={() => onChange(count - 1)} disabled={count <= servings.min}
        aria-label={decreaseLabel} className="serving-button">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
      </button>
      <output className="min-w-[26px] text-center font-heading text-xl tabular-nums" aria-live="polite">{count}</output>
      <button type="button" onClick={() => onChange(count + 1)} disabled={count >= servings.max}
        aria-label={increaseLabel} className="serving-button">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
