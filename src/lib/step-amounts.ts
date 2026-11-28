import type { Ingredient, StepAmount, Unit } from '../data/recipes/types';
import { formatAmount } from './format.ts';

type Quantity = Pick<Ingredient, 'amount' | 'amountMax' | 'unit'>;
export type StepTextPart = { kind: 'text' | 'amount'; text: string };

/** Shared by React, server-rendered instructions, and Recipe JSON-LD. */
export function resolveStepText(
  text: string,
  amounts: Record<string, StepAmount> = {},
  ingredients: Quantity[],
  scale: number,
  units: Record<Unit, string>,
): StepTextPart[] {
  const parts: StepTextPart[] = [];
  let cursor = 0;
  for (const match of text.matchAll(/\{amount:([^{}]+)\}/g)) {
    if (match.index > cursor) parts.push({ kind: 'text', text: text.slice(cursor, match.index) });
    const name = match[1];
    const source = Object.hasOwn(amounts, name) ? amounts[name] : undefined;
    if (!source) throw new Error(`Unknown step amount: ${name}`);
    const quantity = 'ingredient' in source ? ingredients[source.ingredient] : source;
    if (quantity?.amount === undefined) throw new Error(`Step amount ${name} needs a measured ingredient or derived quantity`);
    const fraction = 'ingredient' in source ? (source.fraction ?? 1) : 1;
    if (!Number.isFinite(fraction) || fraction <= 0 || fraction > 1) {
      throw new Error(`Invalid fraction for step amount: ${name}`);
    }
    parts.push({
      kind: 'amount',
      text: formatAmount(quantity.amount * fraction * scale, quantity.unit, units,
        quantity.amountMax === undefined ? undefined : quantity.amountMax * fraction * scale),
    });
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) parts.push({ kind: 'text', text: text.slice(cursor) });
  return parts;
}

export function formatStepText(...args: Parameters<typeof resolveStepText>): string {
  return resolveStepText(...args).map((part) => part.text).join('');
}
