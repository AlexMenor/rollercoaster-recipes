import type { IngredientId } from '../ingredients';

export type Locale = 'en' | 'tr' | 'es';

export const locales: Locale[] = ['en', 'tr', 'es'];

export const defaultLocale: Locale = 'en';

export type Localized<T> = Record<Locale, T>;

export type Unit = 'g' | 'kg' | 'ml' | 'l' | 'tsp' | 'dsp' | 'tbsp' | 'cup' | 'pcs' | 'pinch';

export interface Ingredient {
  /** Shared visual identity, reused across recipes, preparations, and locales. */
  ingredientId: IngredientId;
  /** Base amount for `servings.default`; omit for unmeasured ingredients such as toppings. */
  amount?: number;
  /** Optional upper end of a quantity range, also for `servings.default`. */
  amountMax?: number;
  unit: Unit;
  optional?: boolean;
  /** Optional subheading, e.g. "For the salad" / "For the topping". */
  group?: Localized<string>;
  /** Per-locale label, e.g. "carrots, grated". */
  name: Localized<string>;
}

export type StepIllustration = 'chop' | 'mix' | 'pan' | 'pot' | 'bake' | 'rest' | 'blend' | 'serve' | 'rinse' | 'meltButter' | 'addWater' | 'coveredPot' | 'linedCakeTin' | 'cakeWetMixture' | 'plainCakeBatter' | 'carrotWalnutBatter' | 'filledCakeTin' | 'coolingCarrotCake';

export interface StepIngredient {
  /** Index in the recipe's ingredient list, shared by every locale. */
  ingredient: number;
  /** For ingredients split across steps without a measured split. */
  portion?: 'some' | 'remaining' | 'reserved' | 'divided';
}

/** Named quantities used as `{amount:name}` in every translation of a step. */
export type StepAmount =
  | {
      /** Reference the ingredient list instead of repeating its base quantity. */
      ingredient: number;
      /** Use only for a known measured split, e.g. 0.5 for half the total. */
      fraction?: number;
    }
  | {
      /** A derived quantity, e.g. reserved pasta water, at default servings. */
      amount: number;
      amountMax?: number;
      unit: Unit;
    };

export interface Step {
  /** Ingredients prepared or added here; empty when only continuing a mixture. */
  ingredients: StepIngredient[];
  amounts?: Record<string, StepAmount>;
  illustration?: StepIllustration;
  /** Inline amounts use `{amount:name}`, resolved from `amounts`. */
  text: Localized<string>;
  photo?: ImageMetadata;
  /** Reuse the recipe's single picture source for a finished-dish step. */
  useRecipePicture?: boolean;
}

export interface CookingInfo {
  method: 'oven' | 'airFryer';
  temperatureC: number;
  /** A doneness checkpoint is distinct from an estimated cooking duration. */
  timing:
    | { kind: 'duration'; minutes: number; maxMinutes?: number; approximate?: boolean }
    | { kind: 'check'; minutes: number };
  note?: Localized<string>;
}

export interface Recipe {
  /** Stable id, e.g. 'patlican-salatasi'. */
  id: string;
  /** ISO date. */
  createdAt: string;
  /** Minutes. */
  prepTime: number;
  /** Minutes. */
  totalTime: number;
  /** Optional cooking summary, independent of preparation time and servings. */
  cooking?: CookingInfo;
  origin?: Localized<string>;
  picture?: ImageMetadata;
  /** Optional white detail-image panel instead of blending with the page. */
  pictureBackground?: 'white';
  servings: { default: number; min: number; max: number };
  spotifyTrackId?: string;
  /** Recipe ids suggested as accompaniments, linked in the current locale. */
  pairsWith?: string[];
  ingredients: Ingredient[];
  steps: Step[];
  translations: Record<
    Locale,
    {
      slug: string;
      title: string;
      /** Card blurb on the index. */
      indexSummary: string;
      /** Longer intro on the recipe page. */
      summary: string;
    }
  >;
}
