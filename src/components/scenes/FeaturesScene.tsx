// import React from "react";

// import {
//   Timegroup,
//   Text,
// } from "@editframe/react";

// export default function FeaturesScene({
//   features,
// }: any) {
//   return (
//     <Timegroup
//       mode="fixed"
//       duration="5s"
//       className="absolute inset-0 bg-[#0f172a] flex flex-col justify-center px-40"
//     >
//       <Text className="text-white text-[90px] font-black mb-16">
//         Features
//       </Text>

//       <div className="grid grid-cols-2 gap-10">
//         {features.map((item: string, index: number) => (
//           <div
//             key={index}
//             className="bg-white/10 border border-white/20 p-10 rounded-3xl"
//           >
//             <Text
//               split="word"
//               stagger="60ms"
//               className="text-white text-[42px] font-bold"
//             >
//               {item}
//             </Text>
//           </div>
//         ))}
//       </div>
//     </Timegroup>
//   );
// }


import React from "react";
import { Text } from "@editframe/react";

type Props = {
  data: {
    features?: string[];
  };
};

export default function FeaturesScene({ data }: Props) {
  const features = data?.features || [];

  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center px-20">

      <Text className="text-white text-7xl font-black mb-16">
        FEATURES
      </Text>

      <div className="grid grid-cols-2 gap-10 w-[1200px]">
        {features.map((feature, index) => (
          <div
            key={index}
            className="
              bg-white/10
              border
              border-white/20
              rounded-3xl
              p-10
              backdrop-blur-xl
            "
          >
            <Text className="text-white text-4xl font-bold">
              {feature}
            </Text>
          </div>
        ))}
      </div>
    </div>
  );
}