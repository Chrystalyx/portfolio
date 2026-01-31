import React from "react";
import { motion } from "framer-motion";

export const Loader = () => {
    return (
        <div className="flex space-x-2 justify-center items-center h-40 w-full z-[100] relative">
            <motion.div
                className="h-4 w-4 bg-white rounded-full"
                animate={{
                    y: ["0%", "-100%", "0%"],
                }}
                transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                    delay: 0,
                }}
            />
            <motion.div
                className="h-4 w-4 bg-white rounded-full"
                animate={{
                    y: ["0%", "-100%", "0%"],
                }}
                transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                    delay: 0.1,
                }}
            />
            <motion.div
                className="h-4 w-4 bg-white rounded-full"
                animate={{
                    y: ["0%", "-100%", "0%"],
                }}
                transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                    delay: 0.2,
                }}
            />
        </div>
    );
};
