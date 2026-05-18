import React from "react";

import {
  Timegroup,
  Video,
  Text,
} from "@editframe/react";

export default function HeroScene({
  headline,
  subheadline,
  video,
}: any) {
  return (
    <Timegroup
      mode="fixed"
      duration="6s"
      className="absolute inset-0 overflow-hidden"
    >
      <Video
        src={video}
        className="absolute inset-0 w-full h-full"
        style={{
          objectFit: "cover",
        }}
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8">
        <Text
          split="word"
          stagger="100ms"
          className="text-white text-[90px] font-black text-center max-w-[1400px]"
        >
          {headline}
        </Text>

        <Text
          duration="6s"
          className="text-gray-300 text-[40px]"
        >
          {subheadline}
        </Text>
      </div>

      <style>{`
        ef-text-segment {
          display:inline-block;
          animation: slideUp .7s ease both;
          animation-delay: var(--ef-stagger-offset);
        }

        @keyframes slideUp {
          from {
            transform: translateY(120px);
            opacity:0;
          }

          to {
            transform: translateY(0px);
            opacity:1;
          }
        }
      `}</style>
    </Timegroup>
  );
}