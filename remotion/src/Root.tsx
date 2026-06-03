import React from "react";
import { Composition, registerRoot } from "remotion";
import { Day01Limit } from "./compositions/Day01Limit";
import { DURATION_FRAMES, FPS, WIDTH, HEIGHT } from "./data/day01";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Day01Limit"
        component={Day01Limit}
        durationInFrames={DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{}}
      />
    </>
  );
};

registerRoot(RemotionRoot);
