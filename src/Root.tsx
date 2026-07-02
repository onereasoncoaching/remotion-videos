import "./index.css";
import { Composition } from "remotion";
import { InstagramReel } from "./InstagramReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="InstagramReel"
        component={InstagramReel}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          title: "Your Reel Title",
          subtitle: "Add your subtitle here",
        }}
      />
    </>
  );
};
