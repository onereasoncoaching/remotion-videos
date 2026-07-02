import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { theme } from "./reel/theme";
import { HookScene } from "./reel/HookScene";
import { BRollScene } from "./reel/BRollScene";
import { CtaScene } from "./reel/CtaScene";
import type { FitnessReelProps } from "./reel/types";

export const HOOK_DURATION_IN_FRAMES = 75;
export const CTA_DURATION_IN_FRAMES = 100;
export const TRANSITION_DURATION_IN_FRAMES = 20;

export const getCaptionsDurationInFrames = (
  captions: FitnessReelProps["captions"],
) => captions.reduce((sum, cue) => sum + cue.durationInFrames, 0);

/** Total composition length for the given props, used by calculateMetadata. */
export const getFitnessReelDurationInFrames = (
  captions: FitnessReelProps["captions"],
) =>
  HOOK_DURATION_IN_FRAMES +
  getCaptionsDurationInFrames(captions) +
  CTA_DURATION_IN_FRAMES -
  2 * TRANSITION_DURATION_IN_FRAMES;

export const FitnessReel: React.FC<FitnessReelProps> = ({
  brandName,
  handle,
  hook,
  captions,
  brollSrc,
  ctaHeadline,
  ctaSubtext,
}) => {
  const brollDuration = getCaptionsDurationInFrames(captions);

  return (
    <AbsoluteFill style={{ backgroundColor: theme.black }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={HOOK_DURATION_IN_FRAMES}>
          <HookScene hook={hook} brandName={brandName} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION_IN_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={brollDuration}>
          <BRollScene
            captions={captions}
            brollSrc={brollSrc}
            durationInFrames={brollDuration}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION_IN_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={CTA_DURATION_IN_FRAMES}>
          <CtaScene headline={ctaHeadline} subtext={ctaSubtext} handle={handle} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
