import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "./theme";

const CORNER_SIZE = 64;
const INSET = 72;
const THICKNESS = 3;

const Corner: React.FC<{
  progress: number;
  position: "tl" | "tr" | "bl" | "br";
}> = ({ progress, position }) => {
  const isTop = position === "tl" || position === "tr";
  const isLeft = position === "tl" || position === "bl";

  return (
    <div
      style={{
        position: "absolute",
        top: isTop ? INSET : undefined,
        bottom: isTop ? undefined : INSET,
        left: isLeft ? INSET : undefined,
        right: isLeft ? undefined : INSET,
        width: CORNER_SIZE,
        height: CORNER_SIZE,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: isTop ? 0 : undefined,
          bottom: isTop ? undefined : 0,
          left: isLeft ? 0 : "auto",
          right: isLeft ? "auto" : 0,
          width: `${progress * 100}%`,
          height: THICKNESS,
          backgroundColor: theme.gold,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: isTop ? 0 : "auto",
          bottom: isTop ? "auto" : 0,
          left: isLeft ? 0 : undefined,
          right: isLeft ? undefined : 0,
          width: THICKNESS,
          height: `${progress * 100}%`,
          backgroundColor: theme.gold,
        }}
      />
    </div>
  );
};

/** Animated corner brackets that draw themselves in, framing a scene. */
export const GoldFrame: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - delay, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <Corner progress={progress} position="tl" />
      <Corner progress={progress} position="tr" />
      <Corner progress={progress} position="bl" />
      <Corner progress={progress} position="br" />
    </>
  );
};
