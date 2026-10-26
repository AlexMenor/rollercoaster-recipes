import { Fragment } from 'react';
import ServingControl from './ServingControl';
import { formatAmount } from '../lib/format';
import type { Unit } from '../data/recipes/types';

export interface IngredientRow {
  amount?: number;
  amountMax?: number;
  unit: Unit;
  optional?: boolean;
  group?: string;
  name: string;
}

interface Props {
  ingredients: IngredientRow[];
  servings: { default: number; min: number; max: number };
  count: number;
  onCountChange: (count: number) => void;
  labels: { heading: string; servings: string; optional: string; units: Record<Unit, string> };
}

export default function IngredientList({ ingredients, servings, labels, count, onCountChange }: Props) {
  const scale = count / servings.default;

  let lastGroup: string | undefined;

  return (
    <div className="rounded-lg bg-surface p-6 shadow-elev-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 font-heading text-[26px]">{labels.heading}</h2>
        <ServingControl count={count} servings={servings} onChange={onCountChange} label={labels.servings} />
      </div>

      <ul className="m-0 mt-3 flex list-none flex-col p-0">
        {ingredients.map((ing, i) => {
          const groupHeading =
            ing.group && ing.group !== lastGroup ? (
              <li className="pt-4 pb-1 font-heading text-base text-accent-700 first:pt-2">
                {ing.group}
              </li>
            ) : null;
          lastGroup = ing.group;
          return (
            <Fragment key={i}>
              {groupHeading}
              <li className="flex items-baseline gap-3 border-b-[1.5px] border-dashed border-ink/20 py-2.5 text-[15px]">
                <span className="min-w-[58px] flex-none font-heading text-base text-accent-700">
                  {formatAmount(
                    ing.amount === undefined ? undefined : ing.amount * scale,
                    ing.unit,
                    labels.units,
                    ing.amountMax === undefined ? undefined : ing.amountMax * scale,
                  )}
                </span>
                <span className="flex-1">{ing.name}</span>
                {ing.optional && (
                  <span className="rounded-lg border-[1.5px] border-accent-2-700 px-2.5 py-0.5 text-[11px] font-semibold text-accent-2-700">
                    {labels.optional}
                  </span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ul>
    </div>
  );
}
