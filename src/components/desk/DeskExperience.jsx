import React, { Component, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookText, RotateCcw } from 'lucide-react';
import DeskScene from './DeskScene';
import DeskFallback from './DeskFallback';
import DeskLoader from './DeskLoader';
import MessageComposerModal from './MessageComposerModal';
import { loadImage } from './canvasHitTest';
import { getFallbackProjects } from '../../data/projectsData';
import { myBooks } from '../../data/booksData';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <DeskFallback notice="3D desk view is unavailable in this browser. Showing the plain read view." />
      );
    }
    return this.props.children;
  }
}

const VALID_VIEWS = new Set(['home', 'laptop', 'folder', 'notebook', 'books', 'tools', 'phone', 'id']);
const MEDIUM_USERNAME = 'Parnassuxx';

const NAV_ITEMS = [
  { id: 'laptop', label: 'Work (Laptop)' },
  { id: 'folder', label: 'Dossier (Bio & Experience)' },
  { id: 'notebook', label: 'Journal (Medium)' },
  { id: 'books', label: 'Bookshelf (35 Books)' },
  { id: 'tools', label: 'Tools (Slip)' },
  { id: 'phone', label: 'Contact (Phone)' },
  { id: 'id', label: 'ID Card' },
];

const openExternal = (url) => {
  if (!url) return;
  if (url.startsWith('mailto:')) {
    window.location.href = url;
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};

const triggerDownload = (url, filename) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || 'download';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const DeskExperience = () => {
  const projects = useMemo(() => getFallbackProjects(), []);

  const [activeView, setActiveView] = useState(() => {
    const param = new URLSearchParams(window.location.search).get('view');
    return param && VALID_VIEWS.has(param) ? param : 'home';
  });
  const [plainMode, setPlainMode] = useState(() => {
    return new URLSearchParams(window.location.search).get('plain') === '1';
  });
  const [isTouch] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: coarse)').matches : false
  );

  const [cameraMoved, setCameraMoved] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [contextLost, setContextLost] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [preloadedImages, setPreloadedImages] = useState({});
  const [loadProgress, setLoadProgress] = useState(0);
  const [loadStatus, setLoadStatus] = useState('Preparing desk');
  const [assetsDone, setAssetsDone] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [loaderMounted, setLoaderMounted] = useState(() => {
    return new URLSearchParams(window.location.search).get('plain') !== '1';
  });
  const [showComposer, setShowComposer] = useState(false);

  // Interactive CanvasTexture states
  const [laptopTabIndex, setLaptopTabIndex] = useState(0);
  const [laptopTabOffset, setLaptopTabOffset] = useState(0);
  const [folderSpread, setFolderSpread] = useState(0);
  const [focusedSheet, setFocusedSheet] = useState(null);
  const [experience, setExperience] = useState([]);
  const [mediumPosts, setMediumPosts] = useState([]);
  const [mediumLoading, setMediumLoading] = useState(true);
  const [mediumError, setMediumError] = useState(false);
  const [notebookPage, setNotebookPage] = useState(0);
  const [bookFilter, setBookFilter] = useState('all');
  const [bookPage, setBookPage] = useState(0);
  const [idFlipped, setIdFlipped] = useState(false);

  const setViewWithUrl = useCallback((viewId) => {
    setActiveView(viewId);
    if (viewId !== 'folder') {
      setFolderSpread(0);
      setFocusedSheet(null);
    }
    if (viewId !== 'phone') setShowComposer(false);
    const url = new URL(window.location.href);
    if (viewId === 'home') {
      url.searchParams.delete('view');
    } else {
      url.searchParams.set('view', viewId);
    }
    window.history.replaceState({}, '', url.pathname + url.search);
  }, []);

  // Preload 100% of assets (fonts, experience, images, books, Medium RSS) before revealing desk
  const fetchMedium = useCallback(async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    try {
      setMediumLoading(true);
      setMediumError(false);
      const res = await fetch(
        `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${MEDIUM_USERNAME}`,
        { signal: controller.signal }
      );
      const data = await res.json();
      if (data.status === 'ok' && Array.isArray(data.items)) {
        setMediumPosts(data.items);
      } else {
        setMediumError(true);
      }
    } catch {
      setMediumError(true);
    } finally {
      clearTimeout(timer);
      setMediumLoading(false);
    }
  }, []);

  useEffect(() => {
    if (plainMode) return undefined;
    let cancelled = false;

    const imageUrls = Array.from(
      new Set([
        '/assets/profile.jpg',
        '/assets/shaun-murphy.jpg',
        '/assets/chopin.jpg',
        ...projects.map((p) => p.image).filter(Boolean),
        ...myBooks.map((b) => b.cover).filter(Boolean),
      ])
    );

    // Total real steps: fonts + experience + medium + every image
    const total = 3 + imageUrls.length;
    let completed = 0;

    const tick = (label) => {
      completed += 1;
      if (cancelled) return;
      if (label) setLoadStatus(label);
      setLoadProgress((completed / total) * 100);
    };

    const runPreload = async () => {
      const fontsTask = (document.fonts?.ready || Promise.resolve()).then(() => {
        if (!cancelled) setFontsReady(true);
        tick('Loaded typography');
      });

      const expTask = fetch('/data/experience.json')
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => {
          if (!cancelled) setExperience(Array.isArray(data) ? data : []);
        })
        .catch(() => {})
        .finally(() => tick('Loaded dossier'));

      const mediumTask = fetchMedium().finally(() => tick('Loaded journal'));

      const loadedMap = {};
      const imgTasks = imageUrls.map((url) =>
        loadImage(url).then((img) => {
          if (img) loadedMap[url] = img;
          tick('Loading desk assets');
        })
      );

      await Promise.all([fontsTask, expTask, mediumTask, ...imgTasks]);
      if (cancelled) return;
      setPreloadedImages(loadedMap);
      setLoadProgress(100);
      setLoadStatus('Desk ready');
      setAssetsDone(true);
    };

    runPreload();

    return () => {
      cancelled = true;
    };
  }, [fetchMedium, plainMode, projects]);

  const isFullyReady = assetsDone && sceneReady;

  useEffect(() => {
    if (!isFullyReady || !loaderMounted) return undefined;
    const t = setTimeout(() => setLoaderMounted(false), 520);
    return () => clearTimeout(t);
  }, [isFullyReady, loaderMounted]);

  // Keyboard Escape handler
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (showComposer) {
        setShowComposer(false);
      } else if (activeView === 'folder' && focusedSheet) {
        setFocusedSheet(null);
      } else if (activeView !== 'home') {
        setViewWithUrl('home');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, focusedSheet, showComposer, setViewWithUrl]);

  // Scroll wheel spreads out the 4 Dossier sheets in 3D space
  useEffect(() => {
    if (activeView !== 'folder' || focusedSheet) return undefined;
    const onWheel = (e) => {
      setFolderSpread((prev) => Math.max(0, Math.min(1, prev + e.deltaY * 0.0018)));
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [activeView, focusedSheet]);

  const handleSelect = useCallback((viewId) => {
    if (VALID_VIEWS.has(viewId)) setViewWithUrl(viewId);
  }, [setViewWithUrl]);

  const handleLaptopAction = useCallback((action) => {
    if (action.type === 'selectTab') {
      setLaptopTabIndex(action.index);
    } else if (action.type === 'tabPrev') {
      setLaptopTabOffset((o) => Math.max(0, o - 1));
    } else if (action.type === 'tabNext') {
      setLaptopTabOffset((o) => Math.min(Math.max(0, projects.length - 5), o + 1));
    } else if (action.type === 'openUrl') {
      openExternal(action.url);
    }
  }, [projects.length]);

  const handleFolderAction = useCallback((action) => {
    if (action.type === 'download') {
      triggerDownload(action.url, action.filename);
    } else if (action.type === 'openView') {
      setViewWithUrl(action.view);
    }
  }, [setViewWithUrl]);

  const handleNotebookAction = useCallback((action) => {
    if (action.type === 'openUrl') {
      openExternal(action.url);
    } else if (action.type === 'retryMedium') {
      fetchMedium();
    } else if (action.type === 'nbPrev') {
      setNotebookPage((p) => Math.max(0, p - 1));
    } else if (action.type === 'nbNext') {
      setNotebookPage((p) => p + 1);
    }
  }, [fetchMedium]);

  const handleBooksAction = useCallback((action) => {
    if (action.type === 'bookFilter') {
      setBookFilter(action.filter);
      setBookPage(0);
    } else if (action.type === 'bookPrev') {
      setBookPage((p) => Math.max(0, p - 1));
    } else if (action.type === 'bookNext') {
      setBookPage((p) => p + 1);
    }
  }, []);

  const handlePhoneAction = useCallback((action) => {
    if (action.type === 'openUrl') {
      openExternal(action.url);
    } else if (action.type === 'download') {
      triggerDownload(action.url, action.filename);
    } else if (action.type === 'openMessageComposer') {
      setShowComposer(true);
    }
  }, []);

  const handleIdAction = useCallback((action) => {
    if (action.type === 'flipId') {
      setIdFlipped((f) => !f);
    } else if (action.type === 'download') {
      triggerDownload(action.url, action.filename);
    }
  }, []);

  if (plainMode) {
    return (
      <DeskFallback
        onSwitchToDesk={() => {
          setContextLost(false);
          setPlainMode(false);
          setViewWithUrl('home');
        }}
      />
    );
  }

  if (contextLost) {
    return (
      <DeskFallback
        notice="WebGL context was lost. Showing plain read view."
        onSwitchToDesk={() => {
          setContextLost(false);
          setViewWithUrl('home');
        }}
      />
    );
  }

  const verb = isTouch ? 'Tap' : 'Click';
  const hintMap = {
    home: `Drag to look around. ${verb} any object to open it.`,
    laptop: `${verb} tabs to switch projects or GitHub to inspect code.`,
    folder: focusedSheet
      ? 'Press Esc or click Back to papers to view all sheets.'
      : `Scroll to spread out the papers. ${verb} any sheet to focus.`,
    notebook: `${verb} any essay card to read on Medium.`,
    books: `${verb} filters or Next / Prev to browse 35 books.`,
    tools: 'Tools & stack slip. Press Esc to return.',
    phone: `${verb} any notification or Write a Message.`,
    id: `${verb} the card to flip between front and back.`,
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0e1418] text-[#f4efe8]">
      {/* Semantic mirror for screen readers */}
      <div className="sr-only">
        <h1>Axel: Full-Stack Developer and Creative Writer</h1>
        <p>
          Full WebGL interactive desk portfolio. Use the quick navigation buttons to open Projects, Dossier, Journal, Bookshelf, Tools, Contact Phone, or ID Card.
        </p>
      </div>

      {/* Keyboard-only quick navigation */}
      <nav className="desk-nav" aria-label="Desk quick navigation">
        {NAV_ITEMS.map((item) => (
          <button key={item.id} type="button" onClick={() => handleSelect(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Top-right Plain View switch */}
      <div className="fixed top-[max(16px,env(safe-area-inset-top))] right-[max(18px,env(safe-area-inset-right))] z-50">
        <button
          type="button"
          onClick={() => setPlainMode(true)}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 rounded-full bg-[#121b20]/85 border border-white/15 text-xs font-medium text-[#e6dfd5] hover:border-[#5f9598] transition-colors"
        >
          <BookText size={14} className="text-[#5f9598]" />
          Plain View
        </button>
      </div>

      {/* Subtle corner title on desk home */}
      {activeView === 'home' && (
        <header className="fixed top-[max(16px,env(safe-area-inset-top))] left-[max(18px,env(safe-area-inset-left))] z-40 pointer-events-none">
          <h1 className="font-serif text-2xl sm:text-3xl text-[#f4efe8] leading-none">
            Axel
          </h1>
          <p className="text-[11px] font-mono text-[#9eb2b8] mt-1 tracking-wide">
            Developer &amp; Writer
          </p>
        </header>
      )}

      {/* Full WebGL CanvasTexture 3D Scene */}
      <WebGLErrorBoundary>
        <DeskScene
          activeView={activeView}
          onSelect={handleSelect}
          resetSignal={resetSignal}
          onCameraMoved={setCameraMoved}
          onContextLost={() => setContextLost(true)}
          projects={projects}
          laptopTabIndex={laptopTabIndex}
          laptopTabOffset={laptopTabOffset}
          onLaptopAction={handleLaptopAction}
          experience={experience}
          folderSpread={folderSpread}
          focusedSheet={focusedSheet}
          onFocusSheet={setFocusedSheet}
          onFolderAction={handleFolderAction}
          mediumPosts={mediumPosts}
          mediumLoading={mediumLoading}
          mediumError={mediumError}
          notebookPage={notebookPage}
          onNotebookAction={handleNotebookAction}
          books={myBooks}
          bookFilter={bookFilter}
          bookPage={bookPage}
          onBooksAction={handleBooksAction}
          onPhoneAction={handlePhoneAction}
          idFlipped={idFlipped}
          onIdAction={handleIdAction}
          fontsReady={fontsReady}
          preloadedImages={preloadedImages}
          onSceneReady={() => setSceneReady(true)}
        />
      </WebGLErrorBoundary>

      <div className="desk-vignette" />

      {/* Minimal 100% real-progress preloader splash */}
      {loaderMounted && (
        <DeskLoader
          progress={loadProgress}
          statusLabel={loadStatus}
          visible={!isFullyReady}
        />
      )}

      {/* Minimal HTML composer card ONLY when clicking "Write a Message" on the 3D phone */}
      <AnimatePresence>
        {showComposer && (
          <MessageComposerModal onClose={() => setShowComposer(false)} />
        )}
      </AnimatePresence>

      {/* Optional compact spread slider for touch devices in folder view */}
      {activeView === 'folder' && isTouch && (
        <div className="fixed right-[max(18px,env(safe-area-inset-right))] bottom-[max(82px,env(safe-area-inset-bottom))] z-60 flex items-center gap-2 bg-[#121b20]/85 border border-white/15 rounded-full px-3 py-1.5">
          <span className="text-[11px] font-mono text-[#c5d4d8]">Spread</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={folderSpread}
            onChange={(e) => setFolderSpread(parseFloat(e.target.value))}
            aria-label="Spread folder papers"
            className="w-20 accent-[#5f9598]"
          />
        </div>
      )}

      {/* Floating Pill Action */}
      {activeView === 'folder' && focusedSheet ? (
        <button
          type="button"
          className="desk-act"
          onClick={() => setFocusedSheet(null)}
        >
          <span className="desk-act-icon desk-act-icon-back" aria-hidden="true">
            <ArrowLeft size={16} />
          </span>
          Back to papers
        </button>
      ) : activeView !== 'home' ? (
        <button
          type="button"
          className="desk-act"
          onClick={() => setViewWithUrl('home')}
        >
          <span className="desk-act-icon desk-act-icon-back" aria-hidden="true">
            <ArrowLeft size={16} />
          </span>
          Back to desk
        </button>
      ) : cameraMoved ? (
        <button
          type="button"
          className="desk-act"
          onClick={() => setResetSignal((s) => s + 1)}
        >
          <span className="desk-act-icon desk-act-icon-reset" aria-hidden="true">
            <RotateCcw size={15} />
          </span>
          Reset view
        </button>
      ) : null}

      {/* Contextual Hint Pill */}
      <p className={`desk-hint ${activeView !== 'home' ? 'is-zoomed' : ''}`}>
        {hintMap[activeView] || hintMap.home}
      </p>
    </div>
  );
};

export default DeskExperience;
