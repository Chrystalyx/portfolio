import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, User, ExternalLink, RefreshCw } from 'lucide-react';
import { Loader } from '../components/ui/loader';
import Reveal, { RevealGroup } from '../components/Reveal';
import Footer from '../components/Footer';

const WritingPage = () => {
    const MEDIUM_USERNAME = "Parnassuxx";
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchMediumPosts = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(
                `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${MEDIUM_USERNAME}`
            );

            const data = await response.json();

            if (data.status === 'ok' && Array.isArray(data.items)) {
                setPosts(data.items);
            } else {
                throw new Error('Failed to fetch posts.');
            }
        } catch {
            setError("Could not load blog posts at the moment. Please try again or visit Medium directly.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMediumPosts();
    }, []);

    const stripHtml = (html) => {
        const tmp = document.createElement("DIV");
        tmp.innerHTML = html || "";
        const text = tmp.textContent || tmp.innerText || "";
        return text.length > 150 ? text.substring(0, 150) + "..." : text;
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    const getCoverImage = (item) => {
        if (item.thumbnail) return item.thumbnail;
        const imgRegex = /<img[^>]+src="([^">]+)"/;
        const match = (item.content || "").match(imgRegex);
        return match ? match[1] : null;
    };

    return (
        <>
            {loading ? (
                <div className="flex flex-col items-center justify-center h-screen">
                    <Loader />
                </div>
            ) : (
                <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
                    <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <Reveal>
                            <h1 className="font-serif text-4xl md:text-5xl text-[#f4efe8] mb-4">Writing</h1>
                            <p className="text-[#b6c2c6] text-lg max-w-2xl">
                                Thoughts, stories, and ideas from my <span className="text-primary-400">Medium</span> blog.
                            </p>
                        </Reveal>
                        <Reveal delay={0.2}>
                            <a
                                href={`https://medium.com/@${MEDIUM_USERNAME}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm font-medium text-primary-400 hover:text-white transition-colors flex items-center gap-2"
                            >
                                View all on Medium <ExternalLink size={14} />
                            </a>
                        </Reveal>
                    </div>

                    {error && (
                        <div className="text-center text-red-200 py-10 px-6 bg-red-950/30 rounded-xl border border-red-500/25 space-y-4">
                            <p>{error}</p>
                            <div className="flex justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={fetchMediumPosts}
                                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#5f9598] text-[#0e1418] text-sm font-semibold"
                                >
                                    <RefreshCw size={15} /> Retry
                                </button>
                                <a
                                    href={`https://medium.com/@${MEDIUM_USERNAME}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border border-white/20 text-white text-sm font-medium"
                                >
                                    Open Medium <ExternalLink size={15} />
                                </a>
                            </div>
                        </div>
                    )}

                    {!error && posts.length === 0 && (
                        <div className="text-center text-[#b6c2c6] py-12 bg-[#152026] rounded-xl border border-white/10">
                            No published articles found yet.
                        </div>
                    )}

                    {!error && posts.length > 0 && (
                        <RevealGroup staggerDelay={0.08} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.map((post, index) => {
                                const cover = getCoverImage(post);
                                return (
                                    <a
                                        key={post.link || index}
                                        href={post.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block group h-full"
                                    >
                                        <div className="bg-[#152026] border border-white/10 hover:border-[#5f9598]/60 rounded-2xl overflow-hidden card-hover h-full flex flex-col">
                                            {cover && (
                                                <div className="h-48 overflow-hidden relative bg-[#0e1418]">
                                                    <img
                                                        src={cover}
                                                        alt={post.title}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                                                    />
                                                </div>
                                            )}

                                            <div className="p-6 flex flex-col flex-grow">
                                                <div className="flex items-center gap-4 text-xs text-[#9eb0b6] mb-4">
                                                    <div className="flex items-center gap-1">
                                                        <Calendar size={14} />
                                                        {formatDate(post.pubDate)}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <User size={14} />
                                                        {post.author}
                                                    </div>
                                                </div>

                                                <h3 className="font-serif text-2xl text-[#f4efe8] mb-3 group-hover:text-primary-400 transition-colors line-clamp-2">
                                                    {post.title}
                                                </h3>

                                                <p className="text-[#b6c2c6] text-sm mb-6 line-clamp-3 flex-grow">
                                                    {stripHtml(post.description)}
                                                </p>

                                                <div className="flex items-center text-primary-400 text-sm font-medium mt-auto">
                                                    Read article <ArrowRight size={16} className="ml-2" />
                                                </div>
                                            </div>
                                        </div>
                                    </a>
                                );
                            })}
                        </RevealGroup>
                    )}
                </section>
            )}
            <Footer />
        </>
    );
};

export default WritingPage;
