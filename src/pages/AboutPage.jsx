import React from 'react';
import { MapPin, Briefcase } from 'lucide-react';
import Reveal from '../components/Reveal';
import ProfileCard from '../components/ProfileCard';
import TiltedFlipCard from '../components/TiltedFlipCard';
import Footer from '../components/Footer';
import './AboutPage.css';

const AboutPage = () => {
    const favoriteCharacters = [
        {
            image: "/assets/shaun-murphy.jpg",
            name: "Dr. Shaun Murphy",
            subtitle: "The Good Doctor",
            quote: "I am a surgeon. I have the ability to save lives.",
            inspiration: "His unwavering dedication to medicine despite the challenges he faces inspires me to never give up on my goals."
        },
        {
            image: "/assets/chopin.jpg",
            name: "Frédéric Chopin",
            subtitle: "Legendary Composer",
            quote: "Simplicity is the final achievement.",
            inspiration: "His ability to express profound emotions through music teaches me that true artistry lies in touching people's hearts."
        }
    ];

    return (
        <>
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <Reveal>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-12">About Me</h1>
                </Reveal>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    <div className="space-y-8">
                        <Reveal delay={0.1}>
                            <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
                                <span className="flex items-center gap-2">
                                    <MapPin size={16} className="text-primary-400" />
                                    Indonesia
                                </span>
                                <span className="flex items-center gap-2">
                                    <Briefcase size={16} className="text-primary-400" />
                                    Full-Stack Developer
                                </span>
                            </div>
                        </Reveal>

                        <Reveal delay={0.2}>
                            <p className="text-gray-300 text-lg leading-relaxed">
                                Hi! I'm <span className="text-primary-400 font-semibold">Axel</span>, an Information Systems graduate from ITENAS (GPA 3.78), currently working as IT Application Support at PT Praweda Sarana Informatika, and a Full-Stack Developer based in Indonesia.
                            </p>
                        </Reveal>

                        <Reveal delay={0.3}>
                            <p className="text-gray-400 leading-relaxed">
                                To me, lines of code and lines of poetry are not so different: both require structure, logic, and a touch of soul. While I spend my days building robust web applications and solving complex problems, I dedicate my nights to exploring the depths of human emotion through eccentric poetry and anti-mainstream narratives.
                            </p>
                        </Reveal>

                        <Reveal delay={0.4}>
                            <p className="text-gray-400 leading-relaxed">
                                My goal is simple: to build digital experiences that function flawlessly and write stories that resonate deeply. Whether I'm debugging a backend system or drafting my next short story on Medium, I am always creating with purpose.
                            </p>
                        </Reveal>

                        <Reveal delay={0.5}>
                            <div className="pt-6 mt-4 border-t border-white/5 about-favorite-characters-section">
                                <h3 className="text-lg font-bold text-white mb-4">
                                    Favorite Characters
                                </h3>
                                <div className="about-favorite-characters-grid">
                                    {favoriteCharacters.map((character, index) => (
                                        <TiltedFlipCard
                                            key={index}
                                            imageSrc={character.image}
                                            name={character.name}
                                            subtitle={character.subtitle}
                                            quote={character.quote}
                                            inspiration={character.inspiration}
                                        />
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={0.3}>
                        <ProfileCard
                            avatarUrl="/assets/profile.jpg"
                            behindGlowEnabled={true}
                            behindGlowColor="rgba(95, 149, 152, 0.6)"
                            behindGlowSize="60%"
                            enableTilt={false}
                        />
                    </Reveal>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default AboutPage;