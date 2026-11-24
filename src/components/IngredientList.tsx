import { Fragment } from 'react';
import ServingControl from './ServingControl';
import { formatAmount } from '../lib/format';
import type { Unit } from '../data/recipes/types';

export interface IngredientRow {
  icon: string;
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
  labels: { heading: string; servings: string; optional: string; decrease: string; increase: string; units: Record<Unit, string> };
}

export default function IngredientList({ ingredients, servings, labels, count, onCountChange }: Props) {
  const scale = count / servings.default;

  let lastGroup: string | undefined;

  return (
    <div className="ingredient-sheet" id="ingredients">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 font-heading text-[26px]">{labels.heading}</h2>
        <ServingControl count={count} servings={servings} onChange={onCountChange} label={labels.servings}
          decreaseLabel={labels.decrease} increaseLabel={labels.increase} />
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
              <li className="ingredient-row">
                <img
                  className="ingredient-icon"
                  src={ing.icon}
                  alt=""
                  aria-hidden="true"
                  width="52"
                  height="52"
                  loading="lazy"
                  decoding="async"
                />
                <span className="ingredient-name">{ing.name}{ing.optional && <span className="ingredient-optional">{labels.optional}</span>}</span>
                <span className="ingredient-amount">
                  {formatAmount(
                    ing.amount === undefined ? undefined : ing.amount * scale,
                    ing.unit,
                    labels.units,
                    ing.amountMax === undefined ? undefined : ing.amountMax * scale,
                  )}
                </span>
              </li>
            </Fragment>
          );
        })}
      </ul>
    </div>
  );
}
