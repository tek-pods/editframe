import React from "react";

import {
  Timegroup,
  Text,
} from "@editframe/react";

export default function CTAScene({
  cta,
}: any) {
  return (
    <Timegroup
      mode="fixed"
      duration="4s"
      className="absolute inset-0 bg-[#111827] flex flex-col items-center justify-center"
    >
      <Text className="text-white text-[100px] font-black mb-10">
        Ready To Build?
      </Text>

      <button className="px-16 py-8 bg-yellow-400 rounded-2xl text-black text-[42px] font-black">
        {cta}
      </button>
    </Timegroup>
  );
}