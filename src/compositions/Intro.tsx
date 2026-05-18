import { motion } from "framer-motion";

export default function Intro() {
    return (
        <div
            style={{
                width: "1920px",
                height: "1080px",
                background:
                    "radial-gradient(circle at center, #111 0%, #000 70%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <motion.div
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5 }}
                style={{
                    fontSize: "180px",
                    fontWeight: 900,
                    color: "#FFD400",
                    textShadow: "0 0 60px rgba(255,212,0,0.9)",
                }}
            >
                NOVA AI
            </motion.div>
        </div>
    );
}