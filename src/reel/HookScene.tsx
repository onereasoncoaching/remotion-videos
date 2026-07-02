import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily, theme } from "./theme";
import { HighlightedWord, tokenizeHighlightedText } from "./HighlightedText";
import { GoldFrame } from "./GoldFrame";

export const HookScene: React.FC<{ hook: string; brandName: string }> = ({
  hook,
  brandName,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 200, mass: 0.6 },
  });
  const blur = interpolate(entrance, [0, 1], [18, 0]);
  const translateY = interpolate(entrance, [0, 1], [40, 0]);

  const dividerWidth = interpolate(frame, [10, 30], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const brandOpacity = interpolate(frame, [30, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lines = hook.split("\n");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.black,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <GoldFrame />
      <div
        style={{
          filter: `blur(${blur}px)`,
          transform: `translateY(${translateY}px)`,
          textAlign: "center",
          padding: "0 90px",
        }}
      >
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily,
              fontWeight: 800,
              fontSize: 92,
              lineHeight: 1.08,
              letterSpacing: -1,
              textTransform: "uppercase",
            }}
          >
            {tokenizeHighlightedText(line).map((token, j) => (
              <HighlightedWord key={j} token={token} style={{ marginRight: 18 }} />
            ))}
          </div>
        ))}
      </div>
      <div
        style={{
          width: dividerWidth,
          height: 3,
          backgroundColor: theme.gold,
          marginTop: 36,
        }}
      />
      <div
        style={{
          opacity: brandOpacity,
          marginTop: 28,
          fontFamily,
          fontSize: 30,
          letterSpacing: 6,
          color: theme.offWhite,
          textTransform: "uppercase",
        }}
      >
        {brandName}
      </div>
    </AbsoluteFill>
  );
};
