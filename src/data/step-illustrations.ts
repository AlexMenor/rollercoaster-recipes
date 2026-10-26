import rinse from '../assets/cooking-steps/rinse.png';
import meltButter from '../assets/cooking-steps/pilav-butter-oil.png';
import addWater from '../assets/cooking-steps/pilav-add-water.png';
import coveredPot from '../assets/cooking-steps/pilav-covered-pot.png';
import linedCakeTin from '../assets/cooking-steps/carrot-lined-tin.png';
import cakeWetMixture from '../assets/cooking-steps/carrot-wet-mixture.png';
import plainCakeBatter from '../assets/cooking-steps/carrot-plain-batter.png';
import carrotWalnutBatter from '../assets/cooking-steps/carrot-fold-ins.png';
import filledCakeTin from '../assets/cooking-steps/carrot-filled-tin.png';
import coolingCarrotCake from '../assets/cooking-steps/carrot-cooling.png';
import type { StepIllustration } from './recipes/types';

// Only reviewed artwork is available for display. Unreviewed actions have no fallback image.
export const stepIllustrations: Partial<Record<StepIllustration, ImageMetadata>> = {
  rinse, meltButter, addWater, coveredPot,
  linedCakeTin, cakeWetMixture, plainCakeBatter, carrotWalnutBatter, filledCakeTin, coolingCarrotCake,
};
