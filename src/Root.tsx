import "./index.css";
import { Composition } from "remotion";
import { FitnessReel, getFitnessReelDurationInFrames } from "./FitnessReel";
import type { FitnessReelProps } from "./reel/types";

const fitnessReelDefaultProps: FitnessReelProps = {
  brandName: "Brendan Coaching",
  handle: "@yourhandle",
  hook: "3 MISTAKES\n**KILLING** YOUR GAINS",
  captions: [
    { text: "Stop **guessing** your workouts.", durationInFrames: 90 },
    { text: "Follow this **exact** system.", durationInFrames: 90 },
    { text: "Consistency beats **motivation**, every time.", durationInFrames: 100 },
    { text: "This is how real **results** happen.", durationInFrames: 90 },
  ],
  brollSrc: undefined,
  ctaHeadline: "Ready to **transform**?",
  ctaSubtext: "DM \"COACH\" to get started",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FitnessReel"
        component={FitnessReel}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={getFitnessReelDurationInFrames(
          fitnessReelDefaultProps.captions,
        )}
        defaultProps={fitnessReelDefaultProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: getFitnessReelDurationInFrames(props.captions),
        })}
      />
    </>
  );
};
