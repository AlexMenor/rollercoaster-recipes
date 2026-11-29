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
    const stepIngredients = new Set<number>();
    for (const step of recipe.steps) {
      assert.ok(step.ingredients, `${recipe.id}: preparation step is missing ingredient references`);
      const stepReferences = new Set(Object.values(step.amounts ?? {})
        .filter((source) => 'ingredient' in source)
        .map((source) => source.ingredient));
      const used = new Set<number>();
      for (const use of step.ingredients) {
        assert.ok(recipe.ingredients[use.ingredient], `${recipe.id}: unknown step ingredient ${use.ingredient}`);
        assert.ok(!used.has(use.ingredient), `${recipe.id}: repeated step ingredient ${use.ingredient}`);
        used.add(use.ingredient);
        stepIngredients.add(use.ingredient);
        if (recipe.ingredients[use.ingredient].amount !== undefined && !use.portion) {
          assert.ok(stepReferences.has(use.ingredient), `${recipe.id}: ingredient ${use.ingredient} needs an inline amount in the step where it is used`);
        }
      }
      for (const ingredient of stepReferences) {
        assert.ok(used.has(ingredient), `${recipe.id}: inline ingredient ${ingredient} is missing from the step ingredient list`);
      }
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
      assert.ok(stepIngredients.has(index), `${recipe.id}: ingredient ${index} is never linked to a preparation step`);
      if (ingredient.amount !== undefined) assert.ok(referenced.has(index), `${recipe.id}: measured ingredient ${index} missing inline amount`);
    });
  });
}

test('broth shows the potato amount when adding it, as well as when preparing it', () => {
  const recipe = recipes.find((recipe) => recipe.id === 'caldo-valiente')!;
  const step = recipe.steps[3];
  for (const locale of ['en', 'tr', 'es'] as const) {
    const amounts = resolveStepText(step.text[locale], step.amounts, recipe.ingredients, 2, ui[locale].units)
      .filter((part) => part.kind === 'amount').map((part) => part.text);
    assert.deepEqual(amounts, ['2']);
  }
});

test('kofte mixing step includes quantities for every ingredient, including those prepared earlier', () => {
  const recipe = recipes.find((recipe) => recipe.id === 'turkish-kofte')!;
  const step = recipe.steps[2];
  assert.deepEqual(step.ingredients!.map((use) => use.ingredient).sort((a, b) => a - b),
    recipe.ingredients.map((_, index) => index));
  for (const locale of ['en', 'tr', 'es'] as const) {
    assert.equal(resolveStepText(step.text[locale], step.amounts, recipe.ingredients, 0.5, ui[locale].units)
      .filter((part) => part.kind === 'amount').length, recipe.ingredients.length);
  }
});

test('tortilla assembly repeats the prepared ingredient amounts and identifies the raw potato weight', () => {
  const recipe = recipes.find((recipe) => recipe.id === 'spanish-potato-omelette')!;
  const step = recipe.steps[6];
  assert.deepEqual(step.ingredients.map((use) => use.ingredient).sort((a, b) => a - b), [0, 2, 3]);
  for (const locale of ['en', 'tr', 'es'] as const) {
    const parts = resolveStepText(step.text[locale], step.amounts, recipe.ingredients, 0.5, ui[locale].units);
    assert.deepEqual(parts.filter((part) => part.kind === 'amount').map((part) => part.text), ['½ kg', '4', '½']);
  }
  assert.match(step.text.en, /raw potatoes/);
});
