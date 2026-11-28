import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createServer } from 'vite';
import { formatAmount } from '../src/lib/format.ts';
import { formatStepText, resolveStepText } from '../src/lib/step-amounts.ts';
import { ui } from '../src/data/ui.ts';
import type { Recipe, StepAmount } from '../src/data/recipes/types.ts';

// Load the real recipe modules, including their Astro-compatible image imports.
const server = await createServer({
  configFile: false,
  cacheDir: '/tmp/rr-step-amount-tests-vite',
  server: { middlewareMode: true },
  appType: 'custom',
});
let recipes: Recipe[];
try {
  ({ recipes } = await server.ssrLoadModule('/src/data/recipes/index.ts'));
} finally {
  await server.close();
}

const units = ui.en.units;
const ingredients = [{ amount: 100, unit: 'g' as const }, { amount: 0.5, amountMax: 0.75, unit: 'tsp' as const }];

test('ingredient amounts follow servings and edits to the ingredient list', () => {
  const amounts = { oats: { ingredient: 0 } };
  assert.equal(formatStepText('Add {amount:oats} oats.', amounts, ingredients, 0.5, units), 'Add 50 g oats.');
  assert.equal(formatStepText('Add {amount:oats} oats.', amounts, [{ amount: 120, unit: 'g' }], 2, units), 'Add 240 g oats.');
});

test('ranges, known fractions, and derived quantities scale together', () => {
  const amounts: Record<string, StepAmount> = {
    salt: { ingredient: 1 },
    half: { ingredient: 0, fraction: 0.5 },
    water: { amount: 1, unit: 'cup' },
  };
  assert.equal(formatStepText('{amount:salt}; {amount:half}; {amount:water}', amounts, ingredients, 2, units), '1-1 ½ tsp; 100 g; 2 cup');
});

test('only quantity tokens receive emphasis, without treating content as HTML', () => {
  assert.deepEqual(resolveStepText('Add {amount:oats}. Cook 10 minutes at 180°C.', { oats: { ingredient: 0 } }, ingredients, 1, units), [
    { kind: 'text', text: 'Add ' },
    { kind: 'amount', text: '100 g' },
    { kind: 'text', text: '. Cook 10 minutes at 180°C.' },
  ]);
  assert.equal(formatStepText('<b>Mix</b>', {}, ingredients, 1, units), '<b>Mix</b>');
});

test('unresolved, unmeasured, and invalid references fail instead of displaying a wrong amount', () => {
  assert.throws(() => formatStepText('{amount:missing}', {}, ingredients, 1, units), /Unknown step amount/);
  assert.throws(() => formatStepText('{amount:salt}', { salt: { ingredient: 2 } }, ingredients, 1, units), /needs a measured ingredient/);
  assert.throws(() => formatStepText('{amount:salt}', { salt: { ingredient: 0 } }, [{ unit: 'g' }], 1, units), /needs a measured ingredient/);
  assert.throws(() => formatStepText('{amount:salt}', { salt: { ingredient: 0, fraction: 0 } }, ingredients, 1, units), /Invalid fraction/);
});

for (const recipe of recipes) {
  test(`${recipe.id}: all translations reference the same amounts and scale across the serving range`, () => {
    const referenced = new Set<number>();
    for (const step of recipe.steps) {
      const names = Object.keys(step.amounts ?? {}).sort();
      for (const locale of ['en', 'tr', 'es'] as const) {
        const tokens = [...step.text[locale].matchAll(/\{amount:([^{}]+)\}/g)].map((m) => m[1]);
        assert.deepEqual([...new Set(tokens)].sort(), names, `${recipe.id}/${locale}: missing or unused token`);
        for (let count = recipe.servings.min; count <= recipe.servings.max; count++) {
          const scale = count / recipe.servings.default;
          const parts = resolveStepText(step.text[locale], step.amounts, recipe.ingredients, scale, ui[locale].units);
          assert.doesNotMatch(parts.map((p) => p.text).join(''), /\{amount:/);
          const expected = tokens.map((name) => {
            const source = step.amounts![name];
            const quantity = 'ingredient' in source ? recipe.ingredients[source.ingredient] : source;
            const factor = scale * ('ingredient' in source ? source.fraction ?? 1 : 1);
            return formatAmount(quantity.amount! * factor, quantity.unit, ui[locale].units,
              quantity.amountMax === undefined ? undefined : quantity.amountMax * factor);
          });
          assert.deepEqual(parts.filter((p) => p.kind === 'amount').map((p) => p.text), expected);
        }
      }
      for (const source of Object.values(step.amounts ?? {})) {
        if ('ingredient' in source) referenced.add(source.ingredient);
      }
    }
    recipe.ingredients.forEach((ingredient, index) => {
      if (ingredient.amount !== undefined) assert.ok(referenced.has(index), `${recipe.id}: measured ingredient ${index} missing inline amount`);
    });
  });
}
