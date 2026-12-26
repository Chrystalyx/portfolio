import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, Github } from 'lucide-react';
import { getFallbackProjects } from '../../data/projectsData';
import { CONTACT_LINKS, SKILL_CATEGORIES } from '../../data/skillsData';

const DeskFallback = ({ onSwitchToDesk, notice }) => {
  const projects = getFallbackProjects();
  const [experience, setExperience] = useState([]);

  useEffect(() => {
    fetch('/data/experience.json')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setExperience(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  return (
    <main className="plain-mode">
      <div className="plain-mode-inner space-y-16">
        <header className="space-y-4 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#5f9598] uppercase tracking-wider">
              Plain Read View
            </span>
            {onSwitchToDesk && (
              <button
                type="button"
                onClick={onSwitchToDesk}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full bg-[#f3ece2] text-[#142026] text-xs font-semibold hover:bg-white transition-colors"
              >
                <ArrowLeft size={14} />
                Back to 3D Desk
              </button>
            )}
          </div>
          {notice && (
            <p className="text-xs text-[#d4a259] font-mono">{notice}</p>
          )}
          <h1 className="font-serif text-5xl sm:text-6xl text-[#f4efe8] leading-tight">
            Axel
          </h1>
          <p className="text-lg text-[#c5d0d4] leading-relaxed">
            Full-Stack Developer, IT Application Support at PT Praweda Sarana Informatika, and Creative Writer based in Indonesia. Information Systems graduate from ITENAS (GPA 3.78).
          </p>
          <nav className="flex flex-wrap gap-3 pt-2" aria-label="Full pages">
            <Link to="/projects" className="text-sm text-[#5f9598] hover:underline">Projects page</Link>
            <Link to="/writing" className="text-sm text-[#5f9598] hover:underline">Writing page</Link>
            <Link to="/books" className="text-sm text-[#5f9598] hover:underline">Books page</Link>
            <Link to="/about" className="text-sm text-[#5f9598] hover:underline">About page</Link>
            <Link to="/contact" className="text-sm text-[#5f9598] hover:underline">Contact page</Link>
          </nav>
        </header>

        <section>
          <h2 className="font-serif text-3xl text-[#f4efe8] mb-5">Selected Projects</h2>
          <div className="space-y-4">
            {projects.map((p) => (
              <article key={p.title} className="p-4 rounded-xl bg-[#152026] border border-white/10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#f4efe8]">{p.title}</h3>
                    <p className="text-sm text-[#b9c6cb] mt-1">{p.desc}</p>
                  </div>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 p-2 rounded-lg text-[#5f9598] hover:bg-white/5"
                    aria-label={`${p.title} on GitHub`}
                  >
                    <Github size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-[#f4efe8] mb-5">Experience</h2>
          <div className="space-y-4">
            {experience.map((item, i) => (
              <article key={`${item.role}-${i}`} className="border-b border-white/10 pb-4">
                <p className="font-mono text-xs text-[#5f9598]">{item.year}</p>
                <h3 className="text-base font-semibold text-[#f4efe8]">{item.role}</h3>
                <p className="text-sm text-[#c5d0d4]">{item.company}</p>
                {Array.isArray(item.highlights) && item.highlights.length > 0 && (
                  <ul className="mt-2 space-y-1 text-xs text-[#9fb2b8] list-disc list-inside">
                    {item.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {Array.isArray(item.skills) && item.skills.length > 0 && (
                  <p className="mt-2 text-xs font-mono text-[#d4a259]">
                    Skills: {item.skills.join(', ')}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-[#f4efe8] mb-5">Education</h2>
          <article className="p-4 rounded-xl bg-[#152026] border border-white/10">
            <p className="font-mono text-xs text-[#5f9598]">Sep 2022 - Sep 2026</p>
            <h3 className="text-lg font-semibold text-[#f4efe8]">Institut Teknologi Nasional (ITENAS)</h3>
            <p className="text-sm text-[#c5d0d4] mt-1">Bachelor&apos;s Degree, Information Systems • GPA 3.78</p>
          </article>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-[#f4efe8] mb-5">Tools &amp; Stack</h2>
          <div className="space-y-3">
            {SKILL_CATEGORIES.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#d4a259]">
                  {group.title}
                </h3>
                <p className="text-sm text-[#cfd8dc] mt-1">{group.items.join(', ')}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-[#f4efe8] mb-5">Contact</h2>
          <div className="flex flex-wrap gap-3">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                download={link.download}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#152026] border border-white/10 text-sm text-[#f4efe8] hover:border-[#5f9598]"
              >
                {link.download ? <Download size={14} /> : <ExternalLink size={14} />}
                {link.label}: {link.handle}
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default DeskFallback;
