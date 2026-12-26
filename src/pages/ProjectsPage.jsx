import React, { useState, useEffect } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { TechIcon } from '../components/ui/tech-icons';
import { Loader } from '../components/ui/loader';
import Reveal from '../components/Reveal';
import Footer from '../components/Footer';
import { GITHUB_USERNAME, SELECTED_REPOS, getFallbackProjects } from '../data/projectsData';

const ProjectCard = ({ project, index }) => {
    return (
        <Reveal delay={Math.min(index * 0.05, 0.4)}>
            <article className="flex flex-col p-5 rounded-2xl bg-[#152026] border border-white/10 hover:border-[#5f9598]/60 transition-colors h-full">
                <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-[#0e1418] border border-white/5">
                    {project.image ? (
                        <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#5f9598]">
                            <Github size={32} />
                        </div>
                    )}
                </div>

                <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-2">
                        <h2 className="font-serif text-2xl text-[#f4efe8] leading-tight">
                            {project.title}
                        </h2>
                        <span className="shrink-0 text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#d4a259]">
                            {project.category}
                        </span>
                    </div>

                    <p className="text-[#b6c2c6] text-sm mb-4 leading-relaxed flex-grow">
                        {project.desc}
                    </p>

                    {project.languages && project.languages.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                            {project.languages.map((lang) => (
                                <span
                                    key={lang}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0e1418] border border-white/10 text-xs text-[#d6e0e4]"
                                >
                                    <TechIcon name={lang} className="w-3.5 h-3.5" />
                                    <span>{lang}</span>
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10 mt-auto">
                        {project.repo && (
                            <a
                                href={project.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#f4efe8] hover:text-[#5f9598] transition-colors"
                            >
                                <Github size={15} />
                                GitHub
                            </a>
                        )}
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#5f9598] hover:text-[#f4efe8] transition-colors"
                            >
                                <ExternalLink size={15} />
                                Live Demo
                            </a>
                        )}
                    </div>
                </div>
            </article>
        </Reveal>
    );
};

const ProjectsPage = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [notice, setNotice] = useState(null);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const response = await fetch(
                    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
                );

                if (!response.ok) {
                    throw new Error('GitHub API rate limit');
                }

                const allRepos = await response.json();
                const selectedNames = SELECTED_REPOS.map((r) => r.name.toLowerCase());
                const filtered = allRepos.filter((repo) =>
                    selectedNames.includes(repo.name.toLowerCase())
                );

                const merged = SELECTED_REPOS.map((config) => {
                    const match = filtered.find(
                        (r) => r.name.toLowerCase() === config.name.toLowerCase()
                    );
                    return {
                        title: config.name,
                        category: config.category,
                        desc: config.customDesc || match?.description || 'No description available.',
                        languages: config.customTechs || (match?.language ? [match.language] : []),
                        repo: match?.html_url || `https://github.com/${GITHUB_USERNAME}/${config.name}`,
                        link: config.demoLink || match?.homepage || null,
                        image: config.image,
                    };
                });

                setProjects(merged);
            } catch {
                setNotice('Showing curated project archive (GitHub API unavailable).');
                setProjects(getFallbackProjects());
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
            ) : (
                <section className="pt-28 pb-24 px-6 max-w-7xl mx-auto w-full">
                    <div className="mb-12">
                        <Reveal>
                            <h1 className="font-serif text-4xl md:text-5xl text-[#f4efe8] mb-3">Projects</h1>
                            <p className="text-[#b6c2c6] text-lg max-w-2xl">
                                A collection of web, mobile, and desktop projects built to solve real problems.
                            </p>
                            {notice && (
                                <p className="text-xs font-mono text-[#d4a259] mt-3">{notice}</p>
                            )}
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
