# Ingredient illustrations

The shared catalog in `src/data/ingredients.ts` contains 51 ingredient identities
used by the 104 ingredient entries in the current recipe collection. Each
identity has one transparent 192 x 192 PNG source in `src/assets/ingredients/`.

## Reusing an icon

Choose an existing `IngredientId` before adding an ingredient to a recipe:

```ts
{
  ingredientId: 'garlic',
  amount: 2,
  unit: 'pcs',
  name: { en: 'garlic cloves', tr: 'diş sarımsak', es: 'dientes de ajo' },
}
```

The ID describes the ingredient rather than its localized label or preparation.
Whole, chopped, and grated carrot reuse `carrot`. Lemon juice and zest reuse
`lemon`. Crushed tomatoes and passata reuse `tomato`. Names, quantities, units,
groups, and optional flags still belong to the recipe and remain localized.
Distinct ingredients such as potato and sweet potato, or butter and olive oil,
have distinct IDs.

`Ingredient.ingredientId` is required and accepts only catalog keys. When an
ingredient has no existing icon, add one source PNG, import it into the catalog,
and use its new key. Do not add per-recipe or per-language copies.

## Rendering

The recipe page resolves only its required ingredient identities with Astro
`getImage`, producing shared 104 x 104 WebP files for a maximum 52 CSS pixel
display size and Retina screens. The React ingredient list receives optimized
URLs, never image source metadata or unprocessed source URLs. Astro reuses the
same image transform across recipes and locales.

Icons have empty alternative text because the adjacent localized name already
identifies each ingredient. Ingredient amounts continue to scale with servings.
Unmeasured ingredients retain their existing labels and omit the amount.

## Artwork

Generated on 2026-11-23 using the built-in image generation tool, in two
coordinated 5 x 5 transparent atlases. Connected artwork was extracted to
exclude neighboring cells, trimmed, and centered on a transparent 192 x 192 canvas with a maximum subject size of
168 x 168. All 50 resulting icons were reviewed together on the site's cream
surface before use.

Direction for additional icons: a colorful miniature ingredient study in
hand-painted gouache and colored pencil, tactile matte pigment, clear silhouette,
natural painted edges, no text or logo, no surrounding scene or decoration.
Match the existing catalog's visual scale and warm palette. Keep the background
truly transparent. Review the result alongside existing icons before adding it.

The original prompt set follows for reproducibility.

### Shared atlas direction

Use case: stylized-concept. Asset type: production ingredient icon atlas for a cozy personal recipe website. Create a SQUARE sprite atlas with EXACTLY 5 columns and 5 rows of equally spaced isolated ingredient icons, 25 icons total. Every cell is exactly one fifth of canvas width and height. Each icon is centered precisely at its cell center, contained within the middle 65% of its cell, with generous completely empty margins, no object crossing a cell boundary. No borders, no grid lines, no labels or text anywhere. Style: beautiful miniature hand-painted gouache and colored pencil food illustrations, tactile matte pigment, subtly grainy natural edges, simplified bold recognizable silhouettes that read at 48px. Warm appetizing reds, ochres, greens, cream whites, browns and aubergine purple. Coherent stroke and scale across all cells. Flat ingredient studies, each isolated, no scene, no plate unless explicitly specified as a small bowl of powder. No photorealism, no 3D, no typography, no shadows outside each item, no floor or surrounding decorative marks. Background must be genuinely transparent, including all gutters, preserving subtle natural painted edges. Draw clear, simple containers with NO writing where necessary. Canvas requested 2000x2000 or larger square. Row order is strict, read each row LEFT TO RIGHT.

### Atlas A

ROW 1: (1) a single purple eggplant with green cap; (2) a ripe round red tomato with green calyx; (3) an ivory garlic bulb with a single loose clove; (4) a small oregano sprig with tiny green oval leaves; (5) a small glass honey jar of amber honey with wooden dipper. ROW 2: (1) a narrow clear vinegar bottle with reddish amber liquid and cork; (2) a fresh flat-leaf parsley sprig; (3) a brown whole egg and a half egg with yellow yolk; (4) a green glass olive oil bottle with a little olive sprig; (5) a tiny pale blue ceramic bowl filled with white salt crystals. ROW 3: (1) two curved dried red chili peppers; (2) two light brown potatoes; (3) a golden brown whole onion and cut half; (4) two long pointed muted green bay leaves; (5) a tiny terracotta bowl of vivid rusty red paprika. ROW 4: (1) a small ochre bowl of cumin seeds with a few loose seeds; (2) a simple clear drinking glass of pale blue water; (3) a tiny butter-yellow bowl of white granulated sugar with a few sugar cubes; (4) a small unmarked cream paper sachet of vanilla sugar with a vanilla flower beside it; (5) a white glass milk bottle with a powder blue cap. ROW 5: (1) a small kraft paper flour bag with flour and a wheat stem; (2) a small unmarked pale blue baking powder tin with a little spoon of white powder; (3) two rolled cinnamon sticks with a little brown cinnamon powder; (4) a bright orange carrot with green feathery leaves; (5) a cracked walnut with two walnut kernel halves. All 25 items must be distinct and in their specified cells.

### Atlas B

ROW 1: (1) a small sage green ceramic dish with soft white cream cheese and a short spreading knife; (2) a small unmarked coral paper box of baking soda with a little spoon of white powder; (3) an unmarked pale blue buttermilk carton with cream-colored top; (4) a golden yellow pat of butter on a little folded paper wrapper; (5) a tiny amber glass bottle of vanilla extract with vanilla pod and cream flower. ROW 2: (1) a small clear maple syrup bottle filled with amber syrup, red cap and a maple leaf with NO writing; (2) one orange fruit with a cut orange half and green leaf; (3) a small terracotta bowl of creamy white yogurt; (4) a small nest of uncooked golden tagliatelle pasta with a few penne pieces; (5) a little mound of raw pink ground beef in a small cream butcher paper wrap. ROW 3: (1) a small dark wooden pepper grinder with scattered black peppercorns; (2) a dark green wine bottle with burgundy neck and a tiny stemmed glass of red wine, no label text; (3) a wedge of pale golden Parmesan cheese with hard ochre rind; (4) a pomegranate half with ruby seeds and a whole red pomegranate; (5) a pair of raw boneless pink chicken thighs on a little cream butcher paper. ROW 4: (1) a dark green zucchini with two round pale slices; (2) a plump bright red bell pepper with green stem; (3) a purple red onion and a cut half with purple rings; (4) a little cluster of green olives with one olive leaf; (5) a little cluster of dark purple black olives with one olive leaf. ROW 5: (1) a bright yellow whole lemon with one cut lemon half and a green leaf; (2) a small ochre ceramic bowl of rolled oat flakes and a little oat stalk; (3) a small sage green ceramic bowl of dry long grain white rice; (4) a clear glass vegetable oil bottle with golden oil and golden cap, no label text; (5) a reddish purple whole sweet potato and a cut half revealing bright orange flesh. All 25 items must be distinct and in their specified cells.



## Bread icon

Added `src/assets/ingredients/bread.png` for the Turkish köfte recipe during
integration of the shared catalog. Generated with the built-in image generation
tool, resized to a transparent 192 x 192 PNG, and reviewed beside the egg and
beef icons.

Prompt: Two slightly overlapping slices of plain white bread with golden brown
crust and pale cream crumb, centered on a transparent square canvas. Colorful
handmade gouache and colored pencil with visible grain, a clear silhouette, and
comfortable margins. No plate, text, logos, cast shadow, or photorealism.
