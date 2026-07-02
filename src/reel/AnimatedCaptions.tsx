import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "./theme";
import { HighlightedWord, tokenizeHighlightedText } from "./HighlightedText";
import type { CaptionCue } from "./types";

const EXIT_FRAMES = 12;

const CaptionWord: React.FC<{
  token: ReturnType<typeof tokenizeHighlightedText>[number];
  localFrame: number;
  wordStart: number;
  fps: number;
}> = ({ token, localFrame, wordStart, fps }) => {
  const pop = spring({
    frame: localFrame - wordStart,
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.5 },
  });

  return (
    <HighlightedWord
      token={token}
      style={{
        display: "inline-block",
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px) scale(${interpolate(
          pop,
          [0, 1],
          [0.85, 1],
        )})`,
        marginRight: 14,
      }}
    />
  );
};

/**
 * Renders one caption line at a time, word-by-word, in the lower third.
 * `captions` durations are consumed sequentially starting at frame 0
 * of whichever Sequence this is mounted in.
 */
export const AnimatedCaptions: React.FC<{ captions: CaptionCue[] }> = ({
  captions,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let cursor = 0;
  const active = captions.find((cue) => {
    const start = cursor;
    cursor += cue.durationInFrames;
    return frame >= start && frame < cursor;
  });
  if (!active) return null;

  const lineStart = cursor - active.durationInFrames;
  const localFrame = frame - lineStart;

  const tokens = tokenizeHighlightedText(active.text);
  const revealWindow = Math.min(36, active.durationInFrames * 0.5);
  const perWordDelay = tokens.length > 0 ? revealWindow / tokens.length : 0;

  const exitOpacity = interpolate(
    localFrame,
    [active.durationInFrames - EXIT_FRAMES, active.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        bottom: 340,
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          fontFamily,
          fontWeight: 800,
          fontSize: 58,
          lineHeight: 1.2,
          textAlign: "center",
          textShadow: "0 4px 24px rgba(0,0,0,0.8)",
        }}
      >
        {tokens.map((token, i) => (
          <CaptionWord
            key={i}
            token={token}
            localFrame={localFrame}
            wordStart={i * perWordDelay}
            fps={fps}
          />
        ))}
      </div>
    </div>
  );
};
