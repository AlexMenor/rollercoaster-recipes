# Rollercoaster Recipes

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary audience is the owner's personal circle: the owner, their partner,
friends, and family revisiting dishes they cook. This is a personal recipe
collection, rather than a product primarily aimed at acquiring a broad audience.

## Product Purpose

Keep personal recipes easy to find and follow while cooking. Success means being
able to choose a dish, adjust its ingredients to the desired servings, and follow
clear preparation steps in a preferred language.

Cooking utility takes priority over storytelling and musical presentation.

## Positioning

A personal recipe collection with English, Turkish, and Spanish versions and a
song paired with each dish. The existing invitation is to press play and cook
along. Music gives the collection character while the recipe remains the primary
task.

## Operating Context

- Browse or search the recipe collection, then open a recipe to cook from it.
- Review preparation and total time, adjust servings, and follow the ingredients
  and numbered steps. Some recipes include oven or air fryer guidance.
- Play the paired song through the recipe's Spotify embed when available.
- Switch language while staying on the same recipe. Remember explicit language
  choices for subsequent visits.
- Support use on phones and larger screens. Existing print styles hide navigation.

## Capabilities and Constraints

- The existing application uses Astro with React components for recipe search and
  serving adjustments, Tailwind CSS, and repository-managed recipe data.
- Each recipe is one record in `src/data/recipes/`, containing English, Turkish,
  and Spanish translations. Content changes must keep those versions equivalent.
- Every locale has a unique, non-empty recipe slug. Preserve corresponding
  language-switcher destinations, canonical URLs, hreflang links, and sitemap
  alternates. The matching English page is the x-default destination.
- Ingredient quantities scale with selected servings. Preparation steps must not
  hard-code quantities or serving counts; relative proportions, temperatures,
  and cooking times may remain fixed.
- Explicit language selection uses the first-party `rr_locale` cookie for one
  year. Root redirects consult it before browser-language fallback, both on
  Netlify and in the local fallback.
- Keep one source illustration per recipe in `src/assets/`, referenced through
  its `picture` field. Derive thumbnails, responsive detail images, and social
  images through Astro image optimization. Detail images require a high-quality
  responsive srcset with a 2x option.
- Follow `.agents/skills/recipe-workflow/SKILL.md` for recipe additions and recipe
  content or illustration updates.
- Start the development server with `astro dev --background`. Manage it with
  `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Brand Commitments

- Preserve the name Rollercoaster Recipes and the existing connection between
  food, music, and the rollercoaster theme.
- Existing brand assets include `src/assets/brand-cats.png` and
  `src/assets/logo.png`.
- Recipe illustrations follow the repository's binding art direction: square,
  strict overhead compositions, handmade gouache and crayon, visible paper grain,
  warm cream backgrounds, and bright food colors. Center the plate or bowl at
  about 84% of the canvas, with about 8% clear margin on each side. Vary ceramic
  colors across the collection. Use no text, logos, or photorealism.
- Preserve an illustration's composition during edits unless the request changes
  it, and inspect generated results before replacing source assets.
- Do not use em dashes or en dashes in project writing.

## Evidence on Hand

- Real recipes, translations, timings, ingredient quantities, preparation steps,
  and song references live in `src/data/recipes/`.
- Localized interface copy lives in `src/data/ui.ts`.
- Brand and food illustrations live in `src/assets/`.
- Current workflows are implemented in `src/pages/`, `src/components/`, and
  `src/layouts/Layout.astro`.

## Product Principles

1. Make finding and cooking a recipe the easiest path through the product.
2. Keep instructions and adjustable ingredient quantities consistent.
3. Give English, Turkish, and Spanish readers equivalent content and continuity.
4. Let personal character and song pairings support practical cooking.
5. Preserve the collection's real content and shared illustration assets.

## Open Decisions

No product-specific accessibility standard or additional audience has been
established. Do not treat either as a confirmed requirement without further input.
