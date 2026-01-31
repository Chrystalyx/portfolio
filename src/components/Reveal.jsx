import React from 'react';
import { motion } from 'framer-motion';

export const Reveal = ({
    children,
    delay = 0,
    width = "fit-content",
    direction = "up",
    duration = 0.6,
    distance = 30,
    stagger = false,
    staggerDelay = 0.1,
    className = ""
}) => {
    const getInitialPosition = () => {
        switch (direction) {
            case 'up': return { opacity: 0, y: distance };
            case 'down': return { opacity: 0, y: -distance };
            case 'left': return { opacity: 0, x: distance };
            case 'right': return { opacity: 0, x: -distance };
            default: return { opacity: 0, y: distance };
        }
    };

    const getAnimatePosition = () => {
        switch (direction) {
            case 'up':
            case 'down': return { opacity: 1, y: 0 };
            case 'left':
            case 'right': return { opacity: 1, x: 0 };
            default: return { opacity: 1, y: 0 };
        }
    };

    const containerVariants = stagger ? {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: delay,
                staggerChildren: staggerDelay
            }
        }
    } : null;

    const childVariants = stagger ? {
        hidden: getInitialPosition(),
        visible: {
            ...getAnimatePosition(),
            transition: { duration, ease: "easeOut" }
        }
    } : null;

    if (stagger) {
        return (
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                style={{ width }}
                className={className}
            >
                {React.Children.map(children, (child, index) => (
                    <motion.div key={index} variants={childVariants}>
                        {child}
                    </motion.div>
                ))}
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={getInitialPosition()}
            whileInView={getAnimatePosition()}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration, delay, ease: "easeOut" }}
            style={{ width }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export const RevealGroup = ({
    children,
    staggerDelay = 0.1,
    delay = 0,
    className = ""
}) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: delay,
                staggerChildren: staggerDelay
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <motion.div
            className={className}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
        >
            {React.Children.map(children, (child, index) => (
                <motion.div key={index} variants={itemVariants}>
                    {child}
                </motion.div>
            ))}
        </motion.div>
    );
};

export default Reveal;