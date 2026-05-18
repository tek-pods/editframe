import { motion } from "framer-motion";

const items = [
    "AI Generated Video",
    "Dynamic Templates",
    "Instant Rendering",
    "Automated Branding",
];

export default function Features() {
    return (
        <div
            style={{
                width: "1920px",
                height: "1080px",
                background: "#050505",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <h1
                style={{
                    color: "white",
                    fontSize: "90px",
                    marginBottom: "80px",
                }}
            >
                Built For Scale
            </h1>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "40px",
                }}
            >
                {items.map((item, i) => (
                    <motion.div
                        key={item}
                        initial={{ opacity: 0, y: 80 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: i * 0.2,
                        }}
                        style={{
                            width: "500px",
                            padding: "40px",
                            borderRadius: "24px",
                            background: "rgba(255,255,255,0.06)",
                            backdropFilter: "blur(20px)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "white",
                            fontSize: "42px",
                            fontWeight: 700,
                        }}
                    >
                        ⚡ {item}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}