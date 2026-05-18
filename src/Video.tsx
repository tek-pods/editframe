
import React from "react";

import {
  Timegroup,
  Video,
  Audio,
  Text,
  Waveform,
} from "@editframe/react";

import { templateData } from "./data/templateData";

export default function VideoComposition() {
  return (
    <>
      {/* AUDIO */}
      <Audio
        id="music"
        src="/assets/music.mp3"
        volume={0.5}
      />

      {/* ROOT */}
      <Timegroup
        workbench
        mode="sequence"
        overlap="300ms"
        className="w-[1920px] h-[1080px] bg-black overflow-hidden"
      >

        {/* SCENE 1 */}
        <Timegroup
          mode="fixed"
          duration="3s"
          className="w-full h-full bg-black flex items-center justify-center"
        >
          <Text
            split="char"
            stagger="60ms"
            className="text-white text-[120px] font-black"
          >
            {templateData.brand}
          </Text>

          <style>{`
            ef-text-segment {
              display:inline-block;
              animation: introPop .5s ease both;
              animation-delay: var(--ef-stagger-offset);
            }

            @keyframes introPop {
              from {
                transform: translateY(100px) scale(0);
                opacity:0;
              }

              to {
                transform: translateY(0px) scale(1);
                opacity:1;
              }
            }
          `}</style>
        </Timegroup>

        <Timegroup
          mode="fixed"
          duration="6s"
          className="absolute inset-0 w-full h-full relative overflow-hidden"
          style={{
            animation:
              "var(--ef-transition-duration) fadeOut var(--ef-transition-out-start) both",
          }}
        >
          {/* VIDEO */}
          <Video
            src="https://assets.editframe.com/bars-n-tone.mp4"
            className="absolute inset-0 w-full h-full"
            style={{
              objectFit: "cover",
            }}
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/60" />

          {/* CONTENT */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <Text
              split="word"
              stagger="120ms"
              className="text-white text-[90px] font-black text-center max-w-[1400px]"
            >
              {templateData.headline}
            </Text>

            <Text
              duration="6s"
              className="text-gray-300 text-[40px] mt-10"
            >
              {templateData.subheadline}
            </Text>
          </div>


        </Timegroup>


        <Timegroup
          mode="fixed"
          duration="4s"
          className="absolute inset-0 w-full h-full bg-[#0f172a] flex flex-col items-center justify-center gap-10"
          style={{
            animation:
              "var(--ef-transition-duration) fadeIn 0s both",
          }}
        >
          <Text className="text-white text-[90px] font-black">
            FEATURES
          </Text>

          <div className="grid grid-cols-2 gap-10 w-[1400px]">
            {templateData.features.map((item) => (
              <div
                key={item}
                className="bg-white/10 border border-white/20 rounded-3xl p-10"
              >
                <Text className="text-white text-[42px] font-bold">
                  {item}
                </Text>
              </div>
            ))}
          </div>
        </Timegroup>

        {/* SCENE 4 */}
        <Timegroup
          mode="fixed"
          duration="3s"
          className="w-full h-full bg-black flex flex-col items-center justify-center"
        >
          <Text className="text-white text-[100px] font-black mb-10">
            Ready To Build?
          </Text>

          <button className="px-16 py-8 rounded-2xl bg-yellow-400 text-black text-[42px] font-black">
            Start Free Trial
          </button>
        </Timegroup>

        {/* WAVEFORM */}
        <Waveform
          for="music"
          mode="bars"
          color="#FFD400"
          className="absolute bottom-0 left-0 w-full h-[140px]"
        />
        {/* <Audio
          src={templateData.music}
          volume={0.4}
        /> */}
      </Timegroup>
    </>
  );
};
