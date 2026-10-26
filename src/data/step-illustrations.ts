import rinse from '../assets/cooking-steps/rinse.png';
import meltButter from '../assets/cooking-steps/pilav-butter-oil.png';
import addWater from '../assets/cooking-steps/pilav-add-water.png';
import coveredPot from '../assets/cooking-steps/pilav-covered-pot.png';
import type { StepIllustration } from './recipes/types';

// Only reviewed artwork is available for display. Unreviewed actions have no fallback image.
export const stepIllustrations: Partial<Record<StepIllustration, ImageMetadata>> = {
  rinse, meltButter, addWater, coveredPot,
};
