import { motion } from "framer-motion";
import { demoData } from "../data/demoData";

export default function CTA() {
    return (
        <div
            style={{
                width: "1920px",
                height: "1080px",
                background: "black",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <motion.h1
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                style={{
                    color: "white",
                    fontSize: "120px",
                    fontWeight: "bold",
                }}
            >
                {demoData.cta}
            </motion.h1>

            <button
                style={{
                    marginTop: "50px",
                    padding: "24px 48px",
                    fontSize: "36px",
                    background: demoData.accent,
                    border: "none",
                    borderRadius: "16px",
                    fontWeight: "bold",
                }}
            >
                Book Demo
            </button>
        </div>
    );
}