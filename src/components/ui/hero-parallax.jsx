import React from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { TechIcon } from "./tech-icons";

export const HeroParallax = ({
    products
}) => {
    const firstRow = products.slice(0, 5);
    const secondRow = products.slice(5, 10);
    const thirdRow = products.slice(10, 15);

    const ref = React.useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

    const translateX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1000]), springConfig);
    const translateXReverse = useSpring(useTransform(scrollYProgress, [0, 1], [0, -1000]), springConfig);
    const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.2], [15, 0]), springConfig);
    const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2], [0.2, 1]), springConfig);
    const rotateZ = useSpring(useTransform(scrollYProgress, [0, 0.2], [20, 0]), springConfig);
    const translateY = useSpring(useTransform(scrollYProgress, [0, 0.2], [-700, 500]), springConfig);

    return (
        (<div
            ref={ref}
            className="h-[300vh] py-40 overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]">
            <Header />
            <motion.div
                style={{
                    rotateX,
                    rotateZ,
                    translateY,
                    opacity,
                }}
                className="">
                <motion.div className="flex flex-row-reverse space-x-reverse space-x-20 mb-20">
                    {firstRow.map((product) => (
                        <ProductCard product={product} translate={translateX} key={product.title} />
                    ))}
                </motion.div>
                <motion.div className="flex flex-row mb-20 space-x-20">
                    {secondRow.map((product) => (
                        <ProductCard product={product} translate={translateXReverse} key={product.title} />
                    ))}
                </motion.div>
                <motion.div className="flex flex-row-reverse space-x-reverse space-x-20">
                    {thirdRow.map((product) => (
                        <ProductCard product={product} translate={translateX} key={product.title} />
                    ))}
                </motion.div>
            </motion.div>
        </div>)
    );
};

export const Header = () => {
    return (
        (<div
            className="max-w-7xl relative mx-auto py-20 md:py-40 px-4 w-full left-0 top-0">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Projects
            </h1>
            <p className="max-w-2xl text-base md:text-xl mt-8 text-gray-400">
                A collection of projects I've built to solve real-world problems and explore new technologies.
            </p>
        </div>)
    );
};

export const ProductCard = ({
    product,
    translate
}) => {
    return (
        (<motion.div
            style={{
                x: translate,
            }}
            whileHover={{
                y: -20,
            }}
            key={product.title}
            className="group/product h-96 w-[30rem] relative flex-shrink-0 bg-[#0b1f28] border border-white/5 rounded-2xl overflow-hidden">
            <a href={product.link} className="block group-hover/product:shadow-2xl h-full w-full" target="_blank" rel="noopener noreferrer">
                {product.thumbnail ? (
                    <img
                        src={product.thumbnail}
                        height="600"
                        width="600"
                        className="object-cover object-left-top absolute h-full w-full inset-0"
                        alt={product.title} />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-900/50 to-primary-600/20">
                        <div className="text-6xl font-bold text-primary-400/30 group-hover/product:text-primary-400/50 transition-colors">
                            {product.title.charAt(0).toUpperCase()}
                        </div>
                    </div>
                )}
            </a>
            <div
                className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none transition-opacity duration-500"></div>
            <div className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white transition-opacity duration-500">
                <h2 className="font-bold text-2xl mb-2">{product.title}</h2>
                <p className="text-sm text-gray-300 mb-4 line-clamp-3">{product.desc}</p>

                {product.languages && product.languages.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                        {product.languages.slice(0, 5).map((lang, idx) => (
                            <div key={idx} className="bg-white/10 p-2 rounded-full backdrop-blur-sm border border-white/10" title={lang}>
                                <TechIcon name={lang} className="w-4 h-4 text-white" />
                            </div>
                        ))}
                        {product.languages.length > 5 && (
                            <span className="inline-flex items-center justify-center w-8 h-8 text-[10px] font-medium rounded-full bg-white/10 text-gray-300 border border-white/10">
                                +{product.languages.length - 5}
                            </span>
                        )}
                    </div>
                )}            </div>
        </motion.div>)
    );
};
