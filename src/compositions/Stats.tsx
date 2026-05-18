import { motion } from "framer-motion";

export default function Stats() {
    return (
        <div
            style={{
                width: "1920px",
                height: "1080px",
                background: "black",
                color: "white",
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
            }}
        >
            {["10M+", "500+", "99%"].map((stat) => (
                <motion.div
                    key={stat}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1 }}
                    style={{
                        fontSize: "120px",
                        fontWeight: 900,
                        color: "#FFD400",
                    }}
                >
                    {stat}
                </motion.div>
            ))}
        </div>
    );
}