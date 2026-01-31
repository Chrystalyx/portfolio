import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Uranus3D from './3d/Uranus3D';

const Hero = () => {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);
    const words = ["Full-Stack Developer", "Creative Writer", "Storyteller", "Problem Solver"];

    useEffect(() => {
        const handleType = () => {
            const i = loopNum % words.length;
            const fullText = words[i];

            setText(isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );
            setTypingSpeed(isDeleting ? 50 : 150);

            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleType, typingSpeed);

        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, typingSpeed, words]);

    return (
        <section id="home" className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto flex items-center relative overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
                <div className="order-2 lg:order-1 text-center lg:text-left">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block bg-primary-900/30 text-primary-400 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-primary-600/20 mb-6"
                    >
                        ✨ Available for new Projects
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 tracking-tight leading-tight"
                    >
                        Hi, I'm{' '}
                        <span className="gradient-text">Axel</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mb-6"
                    >
                        <span className="text-xl sm:text-2xl lg:text-3xl text-gray-400 font-light">
                            I'm a{' '}
                        </span>
                        <span className="text-xl sm:text-2xl lg:text-3xl text-primary-400 font-medium">
                            {text}
                        </span>
                        <span className="animate-pulse border-r-2 border-primary-600 ml-1"></span>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="text-gray-400 mb-10 leading-relaxed text-base lg:text-lg max-w-lg mx-auto lg:mx-0"
                    >
                        Weaving logic into code and emotions into words. I build seamless digital experiences and craft compelling narratives that resonate.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                    >
                        <Link
                            to="/projects"
                            className="px-8 py-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-medium transition-all shadow-[0_0_30px_rgba(29,84,109,0.4)] hover:shadow-[0_0_40px_rgba(29,84,109,0.6)] hover:scale-105 text-center"
                        >
                            View My Work
                        </Link>
                        <Link
                            to="/contact"
                            className="px-8 py-3.5 border border-white/20 text-gray-300 hover:bg-white/5 hover:border-primary-600/50 rounded-full font-medium transition-all hover:scale-105 text-center"
                        >
                            Get in Touch
                        </Link>
                    </motion.div>
                </div>

                <motion.div
                    className="order-1 lg:order-2 flex justify-center lg:justify-end"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    <div className="w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] lg:w-[400px] lg:h-[400px] xl:w-[450px] xl:h-[450px]">
                        <Uranus3D />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;