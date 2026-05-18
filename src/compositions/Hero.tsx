import { Timegroup, Video, Text } from "@editframe/react";
import { motion } from "framer-motion";
import { demoData } from "../data/demoData";

export default function Hero() {
    return (
        <Timegroup
            mode="fixed"
            duration="6s"
            className="absolute w-full h-full overflow-hidden"
        >
            {/* <Video
                src="/assets/bg.mp4"
                className="absolute inset-0 w-full h-full"
                style={{
                    objectFit: "cover",
                    filter: "brightness(0.35)",
                }}
            /> */}

            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))",
                }}
            />

            <div
                className="absolute inset-0 flex flex-col items-center justify-center"
            >
                <motion.h1
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    style={{
                        fontSize: "140px",
                        fontWeight: 900,
                        color: "#FFD400",
                        textShadow: "0 0 40px rgba(255,212,0,0.8)",
                        letterSpacing: "-4px",
                    }}
                >
                    {demoData.headline}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    style={{
                        color: "white",
                        fontSize: "42px",
                        marginTop: "30px",
                        opacity: 0.9,
                    }}
                >
                    {demoData.subtitle}
                </motion.p>
            </div>
        </Timegroup>
    );
}