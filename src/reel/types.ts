export type CaptionCue = {
  /** Wrap words in **double asterisks** to render them in gold. */
  text: string;
  durationInFrames: number;
};

export type FitnessReelProps = {
  brandName: string;
  handle: string;
  /** Use \n for a line break. Wrap words in **double asterisks** for gold. */
  hook: string;
  captions: CaptionCue[];
  /** Optional video/image to fill the B-roll area. Falls back to a placeholder. */
  brollSrc?: string;
  ctaHeadline: string;
  ctaSubtext: string;
};
