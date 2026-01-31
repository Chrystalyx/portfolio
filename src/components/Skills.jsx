import React from 'react';
import Reveal from './Reveal';
import LogoLoop from './LogoLoop';
import {
    FaReact, FaNodeJs, FaGitAlt, FaBookOpen, FaPenFancy, FaEdit,
    FaFeather, FaBlog, FaDragon, FaChessKnight, FaGraduationCap,
    FaScroll, FaBriefcase, FaFlask, FaUserEdit, FaCode, FaPenNib,
    FaFeatherAlt
} from 'react-icons/fa';
import {
    SiNextdotjs, SiTypescript, SiTailwindcss, SiPostgresql, SiMongodb,
    SiExpress, SiGraphql, SiFlutter, SiKotlin, SiFramer, SiLaravel,
    SiPhp, SiMysql, SiTensorflow, SiFigma, SiVercel, SiGithubactions,
    SiPostman, SiFirebase, SiAndroidstudio
} from 'react-icons/si';
import { VscVscode } from "react-icons/vsc";
import { TbApi } from 'react-icons/tb';

const Skills = () => {
    const iconSize = 40;

    const frontendBackendLogos = [
        { node: <FaReact size={iconSize} color="#61DAFB" />, title: 'React' },
        { node: <SiNextdotjs size={iconSize} color="white" />, title: 'Next.js' },
        { node: <SiTypescript size={iconSize} color="#3178C6" />, title: 'TypeScript' },
        { node: <SiTailwindcss size={iconSize} color="#06B6D4" />, title: 'Tailwind CSS' },
        { node: <FaNodeJs size={iconSize} color="#339933" />, title: 'Node.js' },
        { node: <SiPostgresql size={iconSize} color="#4169E1" />, title: 'PostgreSQL' },
        { node: <SiMongodb size={iconSize} color="#47A248" />, title: 'MongoDB' },
        { node: <SiExpress size={iconSize} color="white" />, title: 'Express.js' },
        { node: <SiGraphql size={iconSize} color="#E10098" />, title: 'GraphQL' },
        { node: <TbApi size={iconSize} color="#FF5722" />, title: 'REST API' },
        { node: <SiFlutter size={iconSize} color="#02569B" />, title: 'Flutter' },
        { node: <SiKotlin size={iconSize} color="#7F52FF" />, title: 'Kotlin' },
        { node: <SiFramer size={iconSize} color="white" />, title: 'Framer Motion' },
        { node: <SiLaravel size={iconSize} color="#FF2D20" />, title: 'Laravel' },
        { node: <SiPhp size={iconSize} color="#777BB4" />, title: 'PHP' },
        { node: <SiMysql size={iconSize} color="#4479A1" />, title: 'MySQL' },
        { node: <SiTensorflow size={iconSize} color="#FF6F00" />, title: 'TensorFlow Lite' }
    ];

    const toolsDevOpsLogos = [
        { node: <FaGitAlt size={iconSize} color="#F05032" />, title: 'Git' },
        { node: <SiFigma size={iconSize} color="#F24E1E" />, title: 'Figma' },
        { node: <SiVercel size={iconSize} color="white" />, title: 'Vercel' },
        { node: <SiGithubactions size={iconSize} color="#2088FF" />, title: 'GitHub Actions' },
        { node: <VscVscode size={iconSize} color="#007ACC" />, title: 'VS Code' },
        { node: <SiPostman size={iconSize} color="#FF6C37" />, title: 'Postman' },
        { node: <SiFirebase size={iconSize} color="#FFCA28" />, title: 'Firebase' },
        { node: <SiAndroidstudio size={iconSize} color="#3DDC84" />, title: 'Android Studio' }
    ];

    const creativeWritingLogos = [
        { node: <FaPenNib size={iconSize} className="text-primary-400" />, title: 'Creative Writing' },
        { node: <FaBookOpen size={iconSize} className="text-primary-400" />, title: 'Storytelling' },
        { node: <FaPenFancy size={iconSize} className="text-primary-400" />, title: 'Copywriting' },
        { node: <FaEdit size={iconSize} className="text-primary-400" />, title: 'Editing' },
        { node: <FaFeather size={iconSize} className="text-primary-400" />, title: 'English Prose' },
        { node: <FaFeatherAlt size={iconSize} className="text-primary-400" />, title: 'Poetry' },
        { node: <FaCode size={iconSize} className="text-primary-400" />, title: 'Technical Writing' },
        { node: <FaBlog size={iconSize} className="text-primary-400" />, title: 'Blogging' },
        { node: <FaDragon size={iconSize} className="text-primary-400" />, title: 'Fiction' },
        { node: <FaChessKnight size={iconSize} className="text-primary-400" />, title: 'Content Strategy' },
        { node: <FaGraduationCap size={iconSize} className="text-primary-400" />, title: 'Academic Writing' },
        { node: <FaScroll size={iconSize} className="text-primary-400" />, title: 'Scriptwriting' },
        { node: <FaBriefcase size={iconSize} className="text-primary-400" />, title: 'Business Writing' },
        { node: <FaFlask size={iconSize} className="text-primary-400" />, title: 'Experimental Writing' },
        { node: <FaUserEdit size={iconSize} className="text-primary-400" />, title: 'UX Writing' }
    ];

    return (
        <section className="py-20 overflow-hidden">
            <div className="px-6 max-w-7xl mx-auto">
                <Reveal>
                    <h2 className="text-3xl font-bold text-white mb-4">Skills & Expertise</h2>
                    <p className="text-gray-400 mb-12">Technologies and tools I work with.</p>
                </Reveal>
            </div>

            <div className="space-y-6">
                <div>
                    <div className="px-6 max-w-7xl mx-auto mb-3">
                        <Reveal delay={0.1}>
                            <span className="text-sm font-medium text-primary-400">Frontend & Backend</span>
                        </Reveal>
                    </div>
                    <LogoLoop
                        logos={frontendBackendLogos}
                        speed={80}
                        direction="left"
                        logoHeight={40}
                        gap={40}
                        pauseOnHover
                        fadeOut
                        fadeOutColor="#061E29"
                        scaleOnHover
                    />
                </div>

                <div>
                    <div className="px-6 max-w-7xl mx-auto mb-3">
                        <Reveal delay={0.2}>
                            <span className="text-sm font-medium text-primary-400">Tools & DevOps</span>
                        </Reveal>
                    </div>
                    <LogoLoop
                        logos={toolsDevOpsLogos}
                        speed={70}
                        direction="right"
                        logoHeight={40}
                        gap={40}
                        pauseOnHover
                        fadeOut
                        fadeOutColor="#061E29"
                        scaleOnHover
                    />
                </div>

                <div>
                    <div className="px-6 max-w-7xl mx-auto mb-3">
                        <Reveal delay={0.3}>
                            <span className="text-sm font-medium text-primary-400">Creative & Writing</span>
                        </Reveal>
                    </div>
                    <LogoLoop
                        logos={creativeWritingLogos}
                        speed={75}
                        direction="left"
                        logoHeight={40}
                        gap={40}
                        pauseOnHover
                        fadeOut
                        fadeOutColor="#061E29"
                        scaleOnHover
                    />
                </div>
            </div>
        </section>
    );
};

export default Skills;