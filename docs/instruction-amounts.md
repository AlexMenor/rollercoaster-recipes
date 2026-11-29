# Inline instruction amounts

Measured quantities belong beside the ingredient in the instruction. They render
in bold with the same rust color as the ingredient list, and update immediately
from either serving control. The recipe's ingredient list remains the source of
truth for amounts, ranges, and units.

Define a named reference on the step, then place its token wherever it fits each
translation:

```ts
amounts: { rice: { ingredient: 0 }, water: { ingredient: 1 } },
text: {
  en: 'Add the rice ({amount:rice}) and hot water ({amount:water}).',
  tr: 'Pirinci ({amount:rice}) ve sıcak suyu ({amount:water}) ekleyin.',
  es: 'Añade el arroz ({amount:rice}) y el agua caliente ({amount:water}).',
},
```

Indices refer to the recipe's shared ingredient array, starting at zero. Token
names are shared across locales; their positions can differ. Do not repeat a
measured ingredient's numeric value in a step. Add an amount in each step that
prepares or adds an ingredient, even when an earlier preparation step already
states its quantity. For example, give the potato amount both when peeling it
and when adding it to the broth. A later step that only cooks a combined mixture
does not need to enumerate the ingredients again.

Every step also declares its `ingredients` references. These drive the shared
"For this step" ingredient display across all recipes, including unmeasured
optional toppings. Use an empty array for steps with no separate ingredient
preparation or addition. Each measured use without a `portion` qualifier needs
an inline amount in that same step.
When a later assembly step repeats a weight for a cooked ingredient, identify it
as the weight before cooking so it is not mistaken for a new cooked-weight target.

The renderer applies `selected servings / default servings` and uses the same
localized units and fraction formatter as the ingredient list. Both ends of a
quantity range scale. Recipe JSON-LD uses the same resolver at default servings,
so placeholders never appear in search instructions. React renders text and
`strong` elements, without parsing recipe text as HTML.

## Splits and derived quantities

- For a known measured split, use `{ ingredient: 0, fraction: 0.5 }`. Both the
  ingredient quantity and its range are multiplied by that fraction and servings.
- For an unspecified split, show the scaled total explicitly and keep "some",
  "remaining", or "reserved" for the individual uses. Do not present a total as
  the amount of a reserved portion. Step ingredient chips with a `portion` label
  omit the numeric total for the same reason.
- Derived quantities without a shopping-list ingredient, such as reserved pasta
  water, can use `{ amount: 1, unit: 'cup' }`. This is the quantity at default
  servings and scales with the rest of the recipe. An `amountMax` is supported.
- Leave unmeasured ingredients, optional garnishes, and final adjustments as
  "to taste" or "as needed". Do not invent a number.
- Cooking times, temperatures, equipment counts, cutting proportions, and piece
  sizes describe technique and do not scale. For example, increasing a pancake
  batch makes more pancakes, rather than making each pancake larger.

`npm test` checks the resolver and every recipe in all three locales across its
entire serving range. It also catches missing translations, unused tokens,
invalid ingredient references, missing per-step ingredient lists, and measured
uses missing an inline amount in the step where they are prepared or added.
Run `npm run build` to verify server rendering and structured data.
