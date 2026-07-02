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

export const CtaScene: React.FC<{
  headline: string;
  subtext: string;
  handle: string;
}> = ({ headline, subtext, handle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 200 } });
  const translateY = interpolate(entrance, [0, 1], [50, 0]);

  const subtextOpacity = interpolate(frame, [12, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle pulse on the CTA pill to draw the eye, once the entrance settles.
  const pulse = 1 + Math.sin(Math.max(frame - 20, 0) / 8) * 0.03;
  const buttonOpacity = interpolate(frame, [20, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.black,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <GoldFrame delay={10} />
      <div
        style={{
          transform: `translateY(${translateY}px)`,
          textAlign: "center",
          padding: "0 90px",
        }}
      >
        <div
          style={{
            fontFamily,
            fontWeight: 800,
            fontSize: 76,
            lineHeight: 1.1,
            letterSpacing: -1,
            textTransform: "uppercase",
          }}
        >
          {tokenizeHighlightedText(headline).map((token, i) => (
            <HighlightedWord key={i} token={token} style={{ marginRight: 16 }} />
          ))}
        </div>

        <div
          style={{
            opacity: subtextOpacity,
            fontFamily,
            fontSize: 32,
            color: theme.offWhite,
            marginTop: 20,
          }}
        >
          {subtext}
        </div>

        <div
          style={{
            opacity: buttonOpacity,
            transform: `scale(${pulse})`,
            display: "inline-block",
            marginTop: 48,
            padding: "20px 48px",
            borderRadius: 999,
            border: `2px solid ${theme.gold}`,
            boxShadow: `0 0 40px ${theme.goldDim}`,
          }}
        >
          <span
            style={{
              fontFamily,
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: 3,
              color: theme.gold,
              textTransform: "uppercase",
            }}
          >
            {handle}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
