import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { COLORS } from "./theme";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Reveal } from "./scenes/Scene2Reveal";
import { Scene3MobileDemo } from "./scenes/Scene3MobileDemo";
import { Scene4DoctorWeb } from "./scenes/Scene4DoctorWeb";
import { Scene5SafetyWeb } from "./scenes/Scene5SafetyWeb";
import { Scene6MobileConsent } from "./scenes/Scene6MobileConsent";
import { Scene7CommandCenter } from "./scenes/Scene7CommandCenter";
import { Scene8Finale } from "./scenes/Scene8Finale";

export const WumiIntro: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper }}>
      {/* VOICEOVER ONLY — zero sound effects, zero synth bed */}
      <Audio src={staticFile("audio/voiceover.mp3")} volume={1.0} />

      <Sequence name="01 - Hook & Problem" from={0} durationInFrames={660}>
        <Scene1Hook />
      </Sequence>

      <Sequence name="02 - Wumi Reveal" from={660} durationInFrames={402}>
        <Scene2Reveal />
      </Sequence>

      <Sequence name="03 - Real Flutter Mobile Demo" from={1062} durationInFrames={822}>
        <Scene3MobileDemo />
      </Sequence>

      <Sequence name="04 - Reception & Doctor Workstation" from={1884} durationInFrames={810}>
        <Scene4DoctorWeb />
      </Sequence>

      <Sequence name="05 - Lab & Pharmacy Safety" from={2694} durationInFrames={804}>
        <Scene5SafetyWeb />
      </Sequence>

      <Sequence name="06 - Mobile Consent & Access Audit" from={3498} durationInFrames={696}>
        <Scene6MobileConsent />
      </Sequence>

      <Sequence name="07 - Command Center & Rails" from={4194} durationInFrames={480}>
        <Scene7CommandCenter />
      </Sequence>

      <Sequence name="08 - Finale" from={4674} durationInFrames={486}>
        <Scene8Finale />
      </Sequence>
    </AbsoluteFill>
  );
};
