import React from "react";
import { Composition } from "remotion";
import { DURATION_FRAMES, FPS, HEIGHT, WIDTH } from "./theme";
import { WumiIntro } from "./WumiIntro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WumiIntro"
        component={WumiIntro}
        durationInFrames={DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
