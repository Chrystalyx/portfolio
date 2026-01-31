import React, { useState, useEffect } from 'react';
import Reveal from './Reveal';
import { Loader } from './ui/loader';
import { Timeline } from './ui/timeline';

const Experience = () => {
    const [experience, setExperience] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExperience = async () => {
            try {
                const response = await fetch('/data/experience.json');
                if (response.ok) {
                    const data = await response.json();
                    setExperience(data);
                }
            } catch (error) {
                console.error('Failed to load experience data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchExperience();
    }, []);

    const timelineData = experience.map(exp => ({
        title: exp.year,
        content: (
            <div>
                <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                <h4 className="text-xl text-primary-400 mb-4">{exp.company}</h4>
                <p className="text-neutral-300 text-base leading-relaxed">
                    {exp.desc || `${exp.role} at ${exp.company}`}
                </p>
                {exp.tech && (
                    <div className="flex flex-wrap gap-2 mt-4">
                        {exp.tech.map((t, i) => (
                            <span key={i} className="px-3 py-1 bg-neutral-800 rounded-full text-xs text-neutral-300 border border-neutral-700">
                                {t}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        )
    }));

    return (
        <section className="w-full bg-neutral-950">
            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader />
                </div>
            ) : null}

            {!loading && experience.length > 0 && (
                <Timeline data={timelineData} />
            )}
        </section>
    );
};

export default Experience;