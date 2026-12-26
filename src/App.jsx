import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import WritingPage from './pages/WritingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BooksPage from './pages/BooksPage';
import NotFoundPage from './pages/NotFoundPage';
import ScrollToTop from './components/ScrollToTop';
import { FloatingDock } from './components/ui/floating-dock';
import {
  IconHome,
  IconBrandGithub,
  IconArticle,
  IconBook,
  IconUser,
  IconMail
} from "@tabler/icons-react";

const App = () => {
  const location = useLocation();
  const isDeskHome = location.pathname === '/';

  const navItems = [
    {
      title: "Desk",
      icon: <IconHome className="h-full w-full text-neutral-300" />,
      href: "/",
    },
    {
      title: "Projects",
      icon: <IconBrandGithub className="h-full w-full text-neutral-300" />,
      href: "/projects",
    },
    {
      title: "Writing",
      icon: <IconArticle className="h-full w-full text-neutral-300" />,
      href: "/writing",
    },
    {
      title: "Books",
      icon: <IconBook className="h-full w-full text-neutral-300" />,
      href: "/books",
    },
    {
      title: "About",
      icon: <IconUser className="h-full w-full text-neutral-300" />,
      href: "/about",
    },
    {
      title: "Contact",
      icon: <IconMail className="h-full w-full text-neutral-300" />,
      href: "/contact",
    },
  ];

  return (
    <div className="min-h-screen font-sans relative bg-[#0e1418] text-[#f4efe8] flex flex-col">
      <ScrollToTop />

      <div className="relative z-10 flex-1 flex flex-col">
        {!isDeskHome && (
          <>
            <div className="fixed bottom-6 right-6 z-[5000] md:hidden">
              <FloatingDock mobileClassName="" items={navItems} />
            </div>
            <div className="hidden md:block">
              <FloatingDock desktopClassName="fixed bottom-4" items={navItems} />
            </div>
          </>
        )}

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/writing" element={<WritingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
