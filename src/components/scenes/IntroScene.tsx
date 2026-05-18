import React from "react";

import {
  Timegroup,
  Text,
} from "@editframe/react";

export default function IntroScene({
  title,
}: {
  title: string;
}) {
  return (
    <Timegroup
      mode="fixed"
      duration="3s"
      className="absolute inset-0 bg-black flex items-center justify-center"
    >
      <Text
        split="char"
        stagger="40ms"
        className="text-white text-[120px] font-black tracking-widest"
      >
        {title}
      </Text>

      <style>{`
        ef-text-segment {
          display:inline-block;
          animation: pop 0.5s cubic-bezier(0.34,1.56,0.64,1) both;
          animation-delay: var(--ef-stagger-offset);
        }

        @keyframes pop {
          from {
            transform: scale(0) rotate(-20deg);
            opacity:0;
          }

          to {
            transform: scale(1) rotate(0deg);
            opacity:1;
          }
        }
      `}</style>
    </Timegroup>
  );
}