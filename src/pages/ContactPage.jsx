import React, { useState } from 'react';
import Reveal from '../components/Reveal';
import Footer from '../components/Footer';
import { BentoGrid, BentoGridItem } from '../components/ui/bento-grid';
import { Mail, Linkedin, Instagram, Github, Download, FileText, Send, MapPin, Code, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    access_key: '04b60eb5-c45c-4768-a3c4-ea70352fd77d',
                    subject: `New message from ${formData.name}`,
                    from_name: formData.name,
                    ...formData
                }),
            });

            const result = await response.json();

            if (result.success) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
                setErrorMessage(result.message || 'Something went wrong');
            }
        } catch (error) {
            setStatus('error');
            setErrorMessage('Failed to send message. Please try again.');
        }
    };

    const ContactForm = () => (
        <div className="h-full flex flex-col justify-between p-2">
            {status === 'success' ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
                    <div className="p-4 bg-green-500/20 rounded-full mb-4">
                        <CheckCircle size={48} className="text-green-400" />
                    </div>
                    <h4 className="text-xl font-bold text-neutral-700 dark:text-neutral-200 mb-2">Message Sent!</h4>
                    <p className="text-neutral-500 mb-4">Thank you for reaching out. I'll get back to you soon.</p>
                    <button
                        onClick={() => setStatus('idle')}
                        className="text-primary-400 hover:text-primary-300 text-sm font-medium"
                    >
                        Send another message
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4 flex flex-col justify-between flex-grow">
                    {status === 'error' && (
                        <div className="flex items-center gap-2 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-sm">
                            <AlertCircle size={16} />
                            <span>{errorMessage}</span>
                        </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                required
                                className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary-500 outline-none placeholder:text-neutral-400"
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                required
                                className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary-500 outline-none placeholder:text-neutral-400"
                            />
                        </div>
                    </div>
                    <div className="flex-grow">
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="4"
                            className="w-full h-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary-500 outline-none resize-none placeholder:text-neutral-400 min-h-[120px]"
                            placeholder="Tell me about your project..."
                            required
                        ></textarea>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                        <div className="transition duration-200 group-hover/bento:translate-x-2">
                            <div className="flex items-center gap-2 mb-1">
                                <Send className="h-4 w-4 text-neutral-500" />
                                <h3 className="font-bold text-neutral-600 dark:text-neutral-200 text-sm">Send a Message</h3>
                            </div>
                            <p className="text-xs font-normal text-neutral-500">I usually respond within 24 hours.</p>
                        </div>
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="bg-black dark:bg-white text-white dark:text-black px-6 py-2 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity flex items-center gap-2 h-fit"
                        >
                            {status === 'loading' ? (
                                <>
                                    <Loader2 size={14} className="animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <Send size={14} />
                                    Send
                                </>
                            )}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );

    const items = [
        {
            title: "Curriculum Vitae",
            description: "View my professional background.",
            header: (
                <a
                    href="/assets/cv.pdf"
                    download="Axel_CV.pdf"
                    className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100 items-center justify-center group/download"
                >
                    <Download size={32} className="text-neutral-400 group-hover/download:text-primary-500 transition-colors" />
                </a>
            ),
            icon: <FileText className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-1",
        },
        {
            title: "Contact Info",
            description: "Email & Location",
            header: (
                <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-100 dark:bg-neutral-900 p-4 flex-col justify-center space-y-2">
                    <a href="mailto:axelsyahwin@gmail.com" className="flex items-center gap-2 text-neutral-600 dark:text-neutral-300 text-xs hover:text-primary-500">
                        <Mail size={14} /> axelsyahwin@gmail.com
                    </a>
                    <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-300 text-xs">
                        <MapPin size={14} /> Indonesia (Remote)
                    </div>
                </div>
            ),
            icon: <Mail className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-1",
        },
        {
            title: "Open for Work",
            description: "Accepting new projects.",
            header: (
                <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-green-500/10 items-center justify-center">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-green-600 dark:text-green-400 text-sm font-medium">Available</span>
                    </div>
                </div>
            ),
            icon: <CheckCircle className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-1",
        },
        {
            title: "",
            description: "",
            header: <ContactForm />,
            icon: null,
            className: "md:col-span-2 md:row-span-2",
        },
        {
            title: "Socials",
            description: "Connect with me.",
            header: (
                <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-100 dark:bg-neutral-900 items-center justify-center gap-4">
                    {[
                        { Icon: Instagram, href: "https://www.instagram.com/chrystalyxx/" },
                        { Icon: Linkedin, href: "https://www.linkedin.com/in/muhammad-axel-syahwin/" },
                        { Icon: Github, href: "https://github.com/Chrystalyx" }
                    ].map((social, idx) => (
                        <a
                            key={idx}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
                        >
                            <social.Icon size={24} />
                        </a>
                    ))}
                </div>
            ),
            icon: <Github className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-1",
        },
        {
            title: "Development",
            description: "Full-stack web & mobile apps.",
            header: (
                <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-blue-500/10 items-center justify-center">
                    <Code size={32} className="text-blue-500" />
                </div>
            ),
            icon: <Code className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-1",
        },
    ];

    return (
        <>
            <section id="contact" className="min-h-screen flex flex-col pt-32 pb-10 px-6">
                <Reveal width="100%">
                    <div className="text-center mb-12 max-w-7xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Let's Work Together
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Have a project in mind or looking for my resume? Let's connect and build something amazing.
                        </p>
                    </div>
                </Reveal>

                <Reveal delay={0.2} width="100%">
                    <div className="max-w-7xl mx-auto w-full">
                        <BentoGrid className="w-full">
                            {items.map((item, i) => (
                                <BentoGridItem
                                    key={i}
                                    title={item.title}
                                    description={item.description}
                                    header={item.header}
                                    icon={item.icon}
                                    className={item.className}
                                />
                            ))}
                        </BentoGrid>
                    </div>
                </Reveal>
            </section>
            <Footer />
        </>
    );
};

export default ContactPage;