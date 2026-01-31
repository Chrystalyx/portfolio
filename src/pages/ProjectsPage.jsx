import React, { useState, useEffect } from 'react';
import { Github, ExternalLink, AlertCircle, ArrowUpRight } from 'lucide-react';
import { TechIcon } from '../components/ui/tech-icons';
import { Loader } from '../components/ui/loader';
import Reveal from '../components/Reveal';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

const SELECTED_REPOS = [
    {
        name: 'MyOwnRecipes',
        customDesc: 'MyOwnRecipes is a smart, AI-powered mobile application built with Flutter that helps users generate creative recipes based on the ingredients they have.',
        demoLink: null,
        image: 'projects/myownrecipes.jpeg',
        customTechs: ['Dart', 'Flutter', 'C++', 'CMake', 'Swift', 'C', 'HTML']
    },
    {
        name: 'SELAM',
        customDesc: 'Selam is an interactive web-based card game designed to spark meaningful conversations and deepen connections between people.',
        demoLink: null,
        image: 'projects/selam.png',
        customTechs: ['JavaScript', 'React', 'Tailwind CSS']
    },
    {
        name: 'GlucoScan-AI',
        customDesc: 'GlucoScan AI is a Flutter-based mobile application designed to help users, especially those with diabetes, monitor their food intake.',
        demoLink: null,
        image: '/projects/glucoscan-ai.jpeg',
        customTechs: ['C++', 'CMake', 'Dart', 'Flutter', 'HTML', 'Swift', 'C']
    },
    {
        name: 'LOFO',
        customDesc: 'LOFO is a Flutter-based mobile application designed to simplify the process of reporting and recovering lost items on campus.',
        demoLink: null,
        image: 'projects/lofo.png',
        customTechs: ['Dart', 'Flutter', 'Firebase', 'C++', 'CMake', 'Swift', 'C', 'HTML']
    },
    {
        name: 'RemindYourSubs',
        customDesc: 'RemindYourSubs is a full-stack web application designed to help users manage their recurring subscriptions, track monthly expenses, and receive payment notifications.',
        demoLink: null,
        image: 'projects/remindyoursubs.png',
        customTechs: ['Java', 'Spring Boot', 'TypeScript', 'HTML', 'CSS', 'Angular', 'MySQL', 'REST API']
    },
    {
        name: 'Werewolf',
        customDesc: 'A modern, real-time multiplayer implementation of the classic social deduction game Werewolf.',
        demoLink: null,
        image: 'projects/werewolf.png',
        customTechs: ['JavaScript', 'Node.js', 'Express', 'Dart', 'Flutter', 'C++', 'CMake', 'Swift', 'C']
    },
    {
        name: 'Rakit',
        customDesc: 'Rakit is a platform dedicated to custom furniture services, designed to connect the urban community with personalized furniture solutions.',
        demoLink: null,
        image: 'projects/rakit.jpeg',
        customTechs: ['JavaScript', 'Tailwind CSS', 'React', 'PHP', 'Laravel', 'MySQL']
    },
    {
        name: 'SentraLokal',
        customDesc: 'SentraLokal is a modern web platform designed to empower and showcase local Micro, Small, and Medium Enterprises (MSMEs/UMKM).',
        demoLink: null,
        image: '/projects/sentralokal.png',
        customTechs: ['JavaScript', 'React']
    },
    {
        name: 'kgnexus',
        customDesc: 'A simple game store website created with PHP and MySQL as Backend.',
        demoLink: null,
        image: '/projects/kgnexus.jpeg',
        customTechs: ['PHP', 'HTML', 'CSS', 'MySQL']
    },
    {
        name: 'scholar-hunt',
        customDesc: 'Scholar Hunt is a comprehensive web-based platform designed to bridge the gap between students and scholarship opportunities.',
        demoLink: null,
        image: '/projects/scholar-hunt.jpg',
        customTechs: ['JavaScript', 'React', 'PHP', 'Blade', 'Tailwind CSS', 'Laravel', 'MySQL']
    },
    {
        name: 'calocare',
        customDesc: 'CaloCare is a comprehensive mobile application designed to help users manage their daily calorie intake and maintain a healthy lifestyle.',
        demoLink: null,
        image: '/projects/calocare.png',
        customTechs: ['Kotlin', 'Firebase']
    },
    {
        name: 'ace-achiever',
        customDesc: 'Ace Achiever is a Java-based desktop application designed to help university students organize their academic productivity.',
        demoLink: null,
        image: '/projects/ace-achiever.jpg',
        customTechs: ['Java', 'MySQL']
    },
];

const GITHUB_USERNAME = 'Chrystalyx';

const ProjectCard = ({ project, index }) => {
    return (
        <Reveal delay={index * 0.1}>
            <motion.div
                className="group relative"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
            >
                <div className="flex flex-col p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-primary-500/40 hover:bg-white/[0.06] transition-all duration-300 relative h-full">

                    <div className="absolute top-4 right-4 flex gap-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                        {project.repo && (
                            <a
                                href={project.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/5"
                                title="View on GitHub"
                            >
                                <Github size={14} className="text-white" />
                            </a>
                        )}
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 transition-colors"
                                title="Live Demo"
                            >
                                <ExternalLink size={14} className="text-white" />
                            </a>
                        )}
                    </div>

                    <div className="w-full h-36 rounded-xl overflow-hidden mb-4 bg-black/20 border border-white/5">
                        {project.image ? (
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-600">
                                <Github size={32} />
                            </div>
                        )}
                    </div>

                    <div className="flex-1 flex flex-col">
                        <h3 className="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors mb-2 line-clamp-1">
                            {project.title}
                        </h3>

                        <p className="text-gray-400 text-sm mb-4 line-clamp-2 h-10 leading-5 flex-grow">
                            {project.desc}
                        </p>

                        <div className="h-20 overflow-hidden">
                            {project.languages && project.languages.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    <div className="flex flex-wrap gap-2 sm:hidden">
                                        {project.languages.slice(0, 4).map((lang, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 transition-colors group-hover:bg-white/10"
                                                title={lang}
                                            >
                                                <TechIcon name={lang} className="w-3.5 h-3.5" />
                                                <span>{lang}</span>
                                            </div>
                                        ))}
                                        {project.languages.length > 4 && (
                                            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                                                +{project.languages.length - 4}
                                            </span>
                                        )}
                                    </div>
                                    <div className="hidden sm:flex lg:hidden flex-wrap gap-2">
                                        {project.languages.slice(0, 5).map((lang, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 transition-colors group-hover:bg-white/10"
                                                title={lang}
                                            >
                                                <TechIcon name={lang} className="w-3.5 h-3.5" />
                                                <span>{lang}</span>
                                            </div>
                                        ))}
                                        {project.languages.length > 5 && (
                                            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                                                +{project.languages.length - 5}
                                            </span>
                                        )}
                                    </div>
                                    <div className="hidden lg:flex flex-wrap gap-2">
                                        {project.languages.slice(0, 6).map((lang, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 transition-colors group-hover:bg-white/10"
                                                title={lang}
                                            >
                                                <TechIcon name={lang} className="w-3.5 h-3.5" />
                                                <span>{lang}</span>
                                            </div>
                                        ))}
                                        {project.languages.length > 6 && (
                                            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                                                +{project.languages.length - 6}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        </Reveal>
    );
};

const ProjectsPage = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(
                    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
                );

                if (!response.ok) {
                    console.warn("GitHub API Error/Rate Limit. Switching to manual data.");
                    throw new Error('Using fallback data');
                }

                const allRepos = await response.json();

                const selectedRepoNames = SELECTED_REPOS.map(r => r.name.toLowerCase());
                const filteredRepos = allRepos.filter(repo =>
                    selectedRepoNames.includes(repo.name.toLowerCase())
                );
                const projectsWithLanguages = await Promise.all(
                    filteredRepos.map(async (repo) => {
                        const customConfig = SELECTED_REPOS.find(
                            r => r.name.toLowerCase() === repo.name.toLowerCase()
                        );

                        let languages = [];
                        if (customConfig?.customTechs && customConfig.customTechs.length > 0) {
                            languages = customConfig.customTechs;
                        } else {
                            try {
                                const langResponse = await fetch(repo.languages_url);
                                if (langResponse.ok) {
                                    const langData = await langResponse.json();
                                    languages = Object.entries(langData)
                                        .sort((a, b) => b[1] - a[1])
                                        .map(([lang]) => lang);
                                }
                            } catch (e) {
                                if (repo.language) {
                                    languages = [repo.language];
                                }
                            }
                        }

                        return {
                            title: repo.name,
                            desc: customConfig?.customDesc || repo.description || 'No description available.',
                            languages: languages,
                            stars: repo.stargazers_count,
                            forks: repo.forks_count,
                            repo: repo.html_url,
                            link: customConfig?.demoLink || repo.homepage || null,
                            image: customConfig?.image || null,
                            updatedAt: new Date(repo.updated_at).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short'
                            }),
                            isFork: repo.fork
                        };
                    })
                );

                const githubRepoNames = filteredRepos.map(r => r.name.toLowerCase());
                const externalProjects = SELECTED_REPOS
                    .filter(r => !githubRepoNames.includes(r.name.toLowerCase()))
                    .map(r => ({
                        title: r.name,
                        desc: r.customDesc || 'No description available.',
                        languages: r.customTechs || [],
                        stars: 0,
                        forks: 0,
                        repo: null,
                        link: r.demoLink || null,
                        image: r.image || null,
                        updatedAt: null,
                        isFork: false,
                        isExternal: true
                    }));

                const allProjects = [...projectsWithLanguages, ...externalProjects];

                allProjects.sort((a, b) => {
                    const indexA = SELECTED_REPOS.findIndex(r => r.name.toLowerCase() === a.title.toLowerCase());
                    const indexB = SELECTED_REPOS.findIndex(r => r.name.toLowerCase() === b.title.toLowerCase());
                    return indexA - indexB;
                });

                setProjects(allProjects);
            } catch (err) {
                console.log("Menggunakan data manual karena API error:", err.message);

                const fallbackProjects = SELECTED_REPOS.map(repo => ({
                    title: repo.name,
                    desc: repo.customDesc || 'Description loading...',
                    languages: repo.customTechs || [],
                    stars: 0,
                    forks: 0,
                    repo: `https://github.com/${GITHUB_USERNAME}/${repo.name}`,
                    link: repo.demoLink,
                    image: repo.image,
                    isExternal: true
                }));

                setProjects(fallbackProjects);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <>
            {loading ? (
                <div className="flex flex-col items-center justify-center h-screen">
                    <Loader />
                </div>
            ) : null}

            {!loading && error && (
                <div className="flex flex-col items-center justify-center h-screen">
                    <div className="p-4 bg-red-500/20 rounded-full mb-4">
                        <AlertCircle size={48} className="text-red-400" />
                    </div>
                    <p className="text-red-400 mb-2">Failed to load projects</p>
                    <p className="text-gray-500 text-sm">{error}</p>
                </div>
            )}

            {!loading && !error && (
                <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                    <div className="mb-12">
                        <Reveal>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Projects</h1>
                            <p className="text-gray-400 text-lg max-w-2xl">
                                A collection of projects I've built to solve real-world problems and explore new technologies.
                            </p>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, index) => (
                            <ProjectCard key={project.title} project={project} index={index} />
                        ))}
                    </div>
                </section>
            )}
            <Footer />
        </>
    );
};

export default ProjectsPage;
