import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, User, Loader2, ExternalLink } from 'lucide-react';
import { Loader } from '../components/ui/loader';
import Reveal, { RevealGroup } from '../components/Reveal';
import Footer from '../components/Footer';

const WritingPage = () => {
    const MEDIUM_USERNAME = "Parnassuxx";
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMediumPosts = async () => {
            try {
                const response = await fetch(
                    `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${MEDIUM_USERNAME}`
                );

                const data = await response.json();

                if (data.status === 'ok') {
                    setPosts(data.items);
                } else {
                    throw new Error('Failed to fetch posts.');
                }
            } catch (err) {
                console.error(err);
                setError("Could not load blog posts at the moment.");
            } finally {
                setLoading(false);
            }
        };

        fetchMediumPosts();
    }, []);

    const stripHtml = (html) => {
        const tmp = document.createElement("DIV");
        tmp.innerHTML = html;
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
        const match = item.content.match(imgRegex);
        return match ? match[1] : "/api/placeholder/600/400";
    };

    return (
        <>
            {loading ? (
                <div className="flex flex-col items-center justify-center h-screen">
                    <Loader />
                </div>
            ) : null}

            {!loading && !error && (
                <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                    <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <Reveal>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Writing</h1>
                            <p className="text-gray-400 text-lg max-w-2xl">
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

                    {!loading && error && (
                        <div className="text-center text-red-400 py-10 bg-red-900/10 rounded-xl border border-red-500/20">
                            {error}
                        </div>
                    )}

                    {!loading && !error && (
                        <RevealGroup staggerDelay={0.1} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.map((post, index) => (
                                <a
                                    key={index}
                                    href={post.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block group h-full"
                                >
                                    <div className="bg-[#0b1f28] border border-white/5 rounded-2xl overflow-hidden card-hover h-full flex flex-col">
                                        <div className="h-48 overflow-hidden relative bg-gray-800">
                                            <img
                                                src={getCoverImage(post)}
                                                alt={post.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-70 group-hover:opacity-100"
                                                onError={(e) => {
                                                    e.target.src = "https://images.unsplash.com/photo-1499750310159-5b600aaf0320?q=80&w=1000&auto=format&fit=crop";
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f28] via-transparent to-transparent"></div>
                                        </div>

                                        <div className="p-6 flex flex-col flex-grow">
                                            <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                                                <div className="flex items-center gap-1">
                                                    <Calendar size={14} />
                                                    {formatDate(post.pubDate)}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <User size={14} />
                                                    {post.author}
                                                </div>
                                            </div>

                                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors line-clamp-2">
                                                {post.title}
                                            </h3>

                                            <p className="text-gray-400 text-sm mb-6 line-clamp-3 flex-grow">
                                                {stripHtml(post.description)}
                                            </p>

                                            <div className="flex items-center text-primary-400 text-sm font-medium group-hover:translate-x-2 transition-transform mt-auto">
                                                Read article <ArrowRight size={16} className="ml-2" />
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </RevealGroup>
                    )}
                </section>
            )}
            <Footer />
        </>
    );
};

export default WritingPage;
