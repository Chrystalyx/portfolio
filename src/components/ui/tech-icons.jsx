import React from 'react';
import {
    SiJavascript, SiTypescript, SiPython, SiHtml5, SiCss3, SiSass, SiPhp,
    SiLaravel, SiSpring, SiCplusplus, SiC, SiGo, SiRust, SiRuby,
    SiSwift, SiKotlin, SiDart, SiVuedotjs, SiReact, SiNextdotjs, SiNodedotjs,
    SiExpress, SiMongodb, SiMysql, SiPostgresql, SiTailwindcss, SiBootstrap,
    SiDocker, SiFirebase, SiGraphql, SiRedis, SiGnubash
} from 'react-icons/si';
import { FaJava, FaCode } from 'react-icons/fa';
import { TbBrandCSharp } from 'react-icons/tb';

const iconMap = {
    'javascript': SiJavascript,
    'js': SiJavascript,
    'typescript': SiTypescript,
    'ts': SiTypescript,
    'python': SiPython,
    'py': SiPython,
    'html': SiHtml5,
    'css': SiCss3,
    'scss': SiSass,
    'sass': SiSass,
    'php': SiPhp,
    'blade': SiLaravel,
    'laravel': SiLaravel,
    'java': FaJava,
    'spring': SiSpring,
    'c++': SiCplusplus,
    'cpp': SiCplusplus,
    'c': SiC,
    'c#': TbBrandCSharp,
    'csharp': TbBrandCSharp,
    'go': SiGo,
    'golang': SiGo,
    'rust': SiRust,
    'ruby': SiRuby,
    'swift': SiSwift,
    'kotlin': SiKotlin,
    'dart': SiDart,
    'vue': SiVuedotjs,
    'vuejs': SiVuedotjs,
    'react': SiReact,
    'reactjs': SiReact,
    'next.js': SiNextdotjs,
    'nextjs': SiNextdotjs,
    'node.js': SiNodedotjs,
    'nodejs': SiNodedotjs,
    'express': SiExpress,
    'mongodb': SiMongodb,
    'mysql': SiMysql,
    'postgresql': SiPostgresql,
    'postgres': SiPostgresql,
    'tailwind css': SiTailwindcss,
    'tailwindcss': SiTailwindcss,
    'bootstrap': SiBootstrap,
    'docker': SiDocker,
    'firebase': SiFirebase,
    'graphql': SiGraphql,
    'redis': SiRedis,
    'shell': SiGnubash,
    'bash': SiGnubash,
};

export const TechIcon = ({ name, className }) => {
    const normalizedName = name.toLowerCase();
    const IconComponent = iconMap[normalizedName] || FaCode;

    return <IconComponent className={className} title={name} />;
};
