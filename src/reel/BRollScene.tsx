import { AbsoluteFill, Img, OffthreadVideo, interpolate, useCurrentFrame } from "remotion";
import { fontFamily, theme } from "./theme";
import { AnimatedCaptions } from "./AnimatedCaptions";
import type { CaptionCue } from "./types";

const isImageSrc = (src: string) => /\.(png|jpe?g|webp|gif|avif)$/i.test(src);

const BRollPlaceholder: React.FC = () => (
  <AbsoluteFill
    style={{
      alignItems: "center",
      justifyContent: "center",
      background:
        "radial-gradient(circle at 50% 40%, #1a1a1a 0%, #000000 70%)",
    }}
  >
    <div
      style={{
        border: `2px dashed ${theme.goldDim}`,
        borderRadius: 24,
        padding: "40px 56px",
      }}
    >
      <div
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 34,
          letterSpacing: 4,
          color: theme.goldDim,
          textAlign: "center",
        }}
      >
        B-ROLL
      </div>
      <div
        style={{
          fontFamily,
          fontSize: 22,
          color: theme.goldDim,
          marginTop: 8,
          textAlign: "center",
        }}
      >
        drop your footage here (brollSrc)
      </div>
    </div>
  </AbsoluteFill>
);

export const BRollScene: React.FC<{
  captions: CaptionCue[];
  brollSrc?: string;
  durationInFrames: number;
}> = ({ captions, brollSrc, durationInFrames }) => {
  const frame = useCurrentFrame();

  // Slow Ken Burns zoom for a cinematic feel over B-roll footage.
  const kenBurnsScale = interpolate(frame, [0, durationInFrames], [1, 1.08], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: theme.black }}>
      <AbsoluteFill style={{ transform: `scale(${kenBurnsScale})` }}>
        {brollSrc ? (
          isImageSrc(brollSrc) ? (
            <Img
              src={brollSrc}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <OffthreadVideo
              src={brollSrc}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )
        ) : (
          <BRollPlaceholder />
        )}
      </AbsoluteFill>

      {/* Scrim so white/gold captions stay legible over any footage */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      <AnimatedCaptions captions={captions} />
    </AbsoluteFill>
  );
};
