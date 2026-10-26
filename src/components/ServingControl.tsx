interface Props {
  count: number;
  servings: { min: number; max: number };
  onChange: (count: number) => void;
  label: string;
}

export default function ServingControl({ count, servings, onChange, label }: Props) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label={label}>
      <span className="text-xs font-semibold text-ink/70">{label}</span>
      <button type="button" onClick={() => onChange(count - 1)} disabled={count <= servings.min}
        aria-label={`${label} -1`}
        className="grid h-10 w-10 cursor-pointer place-content-center rounded-lg border-[1.5px] border-ink text-xl hover:bg-accent-100 disabled:cursor-not-allowed disabled:opacity-45">−</button>
      <output className="min-w-[26px] text-center font-heading text-xl" aria-live="polite">{count}</output>
      <button type="button" onClick={() => onChange(count + 1)} disabled={count >= servings.max}
        aria-label={`${label} +1`}
        className="grid h-10 w-10 cursor-pointer place-content-center rounded-lg border-[1.5px] border-ink text-xl hover:bg-accent-100 disabled:cursor-not-allowed disabled:opacity-45">+</button>
    </div>
  );
}
