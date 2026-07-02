import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type InstagramReelProps = {
  title: string;
  subtitle: string;
};

export const InstagramReel: React.FC<InstagramReelProps> = ({
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    config: {
      damping: 200,
    },
  });

  const subtitleOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0b0b0f",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          transform: `scale(${titleScale})`,
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 90,
          fontWeight: 700,
          color: "white",
          textAlign: "center",
          padding: "0 60px",
        }}
      >
        {title}
      </div>
      <div
        style={{
          opacity: subtitleOpacity,
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 40,
          color: "#a0a0a8",
          textAlign: "center",
          marginTop: 24,
          padding: "0 60px",
        }}
      >
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};
