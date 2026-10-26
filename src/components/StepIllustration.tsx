export interface StepImage {
  src: string;
  srcSet: string;
}

/** Astro provides optimized sizes from the shared cooking artwork or a step photo. */
export default function StepIllustration({ image, alt = '' }: { image: StepImage; alt?: string }) {
  return <img src={image.src} srcSet={image.srcSet}
    sizes="(min-width: 1024px) 176px, (min-width: 640px) 140px, 96px"
    width="352" height="352" loading="lazy" alt={alt}
    className="aspect-square w-full object-contain mix-blend-darken" />;
}
