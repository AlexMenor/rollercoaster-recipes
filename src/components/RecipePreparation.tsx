import { useState, type ReactNode } from 'react';
import IngredientList, { type IngredientRow } from './IngredientList';
import ServingControl from './ServingControl';
import StepIllustration, { type StepImage } from './StepIllustration';
import type { StepAmount, StepIngredient } from '../data/recipes/types';
import type { UiStrings } from '../data/ui';
import { formatAmount } from '../lib/format';
import { resolveStepText } from '../lib/step-amounts';

export interface PreparationStep {
  text: string;
  amounts?: Record<string, StepAmount>;
  ingredients?: StepIngredient[];
  image?: StepImage;
  imageAlt: string;
}

interface Props {
  ingredients: IngredientRow[];
  steps: PreparationStep[];
  servings: { default: number; min: number; max: number };
  labels: Pick<UiStrings, 'ingredients' | 'servings' | 'optional' | 'decreaseServings' | 'increaseServings' | 'units' | 'steps' | 'step' | 'forThisStep' | 'portion' | 'stepPhoto'>;
  children?: ReactNode;
  cooking?: ReactNode;
  pairings?: ReactNode;
  song?: ReactNode;
}

export default function RecipePreparation({ ingredients, steps, servings, labels, children, cooking, pairings, song }: Props) {
  const [count, setCount] = useState(servings.default);
  const scale = count / servings.default;
  const changeCount = (next: number) => setCount(Math.max(servings.min, Math.min(servings.max, next)));
  return (
    <>
      <div className="recipe-body">
        <div className="recipe-photo">{children}</div>
        <div className="recipe-ingredients">
          {cooking}
          <IngredientList ingredients={ingredients} servings={servings} count={count} onCountChange={changeCount}
            labels={{ heading: labels.ingredients, servings: labels.servings, optional: labels.optional, decrease: labels.decreaseServings, increase: labels.increaseServings, units: labels.units }} />
        </div>
        {song && <div className="recipe-song">{song}</div>}
      </div>
      {pairings}
      <section id="steps" className="preparation" aria-labelledby="preparation-heading">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 id="preparation-heading" className="m-0 font-heading text-3xl">{labels.steps}</h2>
          <ServingControl count={count} servings={servings} onChange={changeCount} label={labels.servings}
            decreaseLabel={labels.decreaseServings} increaseLabel={labels.increaseServings} />
        </div>
        <ol className="m-0 flex list-none flex-col gap-5 p-0">
          {steps.map((step, i) => (
            <li key={i} className={`grid items-start gap-4 rounded-lg bg-surface p-4 shadow-elev-sm sm:gap-6 sm:p-6 print:break-inside-avoid ${step.image ? 'sm:grid-cols-[140px_minmax(0,1fr)] lg:grid-cols-[176px_minmax(0,1fr)]' : ''}`}>
              {step.image && <div className="w-24 overflow-hidden rounded-lg sm:w-full">
                <StepIllustration image={step.image} alt={step.imageAlt} />
              </div>}
              <div className="min-w-0">
                <h3 className="m-0 mb-3 text-xl text-accent-700">{labels.step} {i + 1}</h3>
                <p className="m-0 text-base leading-relaxed">{resolveStepText(step.text, step.amounts, ingredients, scale, labels.units).map((part, j) =>
                  part.kind === 'amount'
                    ? <strong key={j} className="step-amount">{part.text}</strong>
                    : part.text,
                )}</p>
                {!!step.ingredients?.length && (
                  <div className="mt-4 border-t border-dashed border-ink/20 pt-3">
                    <p className="m-0 mb-2 text-xs font-bold uppercase tracking-wider text-ink/65">{labels.forThisStep}</p>
                    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                      {step.ingredients.map((use, j) => {
                        const ing = ingredients[use.ingredient];
                        const amount = use.portion ? '' : formatAmount(ing.amount === undefined ? undefined : ing.amount * scale,
                          ing.unit, labels.units, ing.amountMax === undefined ? undefined : ing.amountMax * scale);
                        return <li key={j} className="rounded-lg border border-ink/15 bg-bg/60 px-3 py-2 text-sm leading-snug">
                          {use.portion && <span className="mb-1 block text-xs text-ink/65">{labels.portion[use.portion]}</span>}
                          {amount && <strong className="text-accent-700">{amount} </strong>}{ing.name}
                          {ing.optional && <span className="ml-1 text-xs text-accent-2-700">({labels.optional})</span>}
                        </li>;
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
