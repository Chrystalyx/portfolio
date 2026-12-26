import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  createCanvas,
  createHighResTexture,
  findHitRegion,
} from './canvasHitTest';
import {
  createLaptopOffTexture,
  LAPTOP_CANVAS_H,
  LAPTOP_CANVAS_W,
  paintLaptopScreen,
} from './textures/laptopPainter';
import {
  paintExperienceSheet,
  paintInspirationsSheet,
  paintPersonalFileSheet,
  SHEET_H,
  SHEET_W,
} from './textures/folderPainter';
import {
  NOTEBOOK_H,
  NOTEBOOK_W,
  paintNotebookSpread,
} from './textures/notebookPainter';
import {
  BOOKS_H,
  BOOKS_W,
  paintBooksCatalog,
} from './textures/booksPainter';
import {
  createBookSpineTexture,
  createDeskMatTexture,
  createFolderCoverTexture,
  createKeyboardTexture,
  createNotebookCoverTexture,
  createPhoneOffTexture,
  ID_H,
  ID_W,
  paintIdCardBack,
  paintIdCardFront,
  paintPhoneScreen,
  paintToolsSlip,
  PHONE_H,
  PHONE_W,
  TOOLS_H,
  TOOLS_W,
} from './textures/deskPropsPainters';

const DESKTOP_LAYOUT = {
  homeCam: [0, 10.6, 2.1],
  laptop: { pos: [-0.15, 0.08, -1.35], rot: [0, 0.02, 0] },
  folder: { pos: [-0.15, 0.02, 1.65], rot: [0, -0.04, 0] },
  notebook: { pos: [-4.25, 0.09, -0.85], rot: [0, 0.12, 0] },
  bookshelf: { pos: [-4.35, 0.02, 2.05], rot: [0, 0.22, 0] },
  uranus: { pos: [3.95, 0.08, -1.95], rot: [0, 0, 0] },
  tools: { pos: [3.15, 0.05, 0.45], rot: [0, -0.09, 0] },
  phone: { pos: [4.75, 0.08, 1.9], rot: [0, -0.18, 0] },
  id: { pos: [-2.35, 0.06, 2.25], rot: [0, 0.16, 0] },
  earphones: { pos: [2.25, 0.04, 2.55], rot: [0, 0.3, 0] },
  glasses: { pos: [-2.55, 0.05, -2.25], rot: [0, -0.24, 0] },
  memoPad: { pos: [2.35, 0.05, -2.65], rot: [0, 0.16, 0] },
};

const MOBILE_LAYOUT = {
  homeCam: [0, 15.8, 1.9],
  laptop: { pos: [0, 0.08, -1.35], rot: [0, 0, 0] },
  folder: { pos: [-0.2, 0.02, 1.45], rot: [0, -0.03, 0] },
  notebook: { pos: [-1.65, 0.09, -3.65], rot: [0, 0.1, 0] },
  uranus: { pos: [1.55, 0.08, -3.55], rot: [0, 0, 0] },
  bookshelf: { pos: [-1.75, 0.02, 3.85], rot: [0, 0.12, 0] },
  tools: { pos: [0.15, 0.05, 3.85], rot: [0, 0.04, 0] },
  phone: { pos: [1.85, 0.08, 3.85], rot: [0, -0.1, 0] },
  id: { pos: [1.85, 0.06, 1.25], rot: [0, 0.12, 0] },
  earphones: { pos: [-1.95, 0.04, -2.05], rot: [0, 0.25, 0] },
  glasses: { pos: [-0.1, 0.05, -3.75], rot: [0, -0.12, 0] },
  memoPad: { pos: [1.9, 0.05, -0.55], rot: [0, 0.18, 0] },
};

/* --- Decorative Atmospheric Props (Pencil, Earphones, Glasses, Memo) --- */
function PencilProp({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.048, 0.048, 1.48, 6]} />
        <meshStandardMaterial color="#d4a259" roughness={0.55} />
      </mesh>
      <mesh castShadow position={[0.84, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.048, 0.22, 12]} />
        <meshStandardMaterial color="#e5c8a2" roughness={0.85} />
      </mesh>
      <mesh position={[0.93, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.018, 0.07, 12]} />
        <meshStandardMaterial color="#1f2326" roughness={0.7} />
      </mesh>
      <mesh position={[-0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 0.12, 16]} />
        <meshStandardMaterial color="#c9b489" roughness={0.3} metalness={0.75} />
      </mesh>
      <mesh position={[-0.87, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.046, 0.046, 0.1, 16]} />
        <meshStandardMaterial color="#cc8a82" roughness={0.85} />
      </mesh>
    </group>
  );
}

function EarphonesProp({ position, rotation }) {
  const cableCurve = useMemo(() => {
    const pts = [
      new THREE.Vector3(-0.35, 0.02, 0.15),
      new THREE.Vector3(-0.1, 0.02, 0.38),
      new THREE.Vector3(0.28, 0.02, 0.25),
      new THREE.Vector3(0.35, 0.02, -0.15),
      new THREE.Vector3(0.05, 0.02, -0.38),
      new THREE.Vector3(-0.3, 0.02, -0.22),
      new THREE.Vector3(-0.18, 0.02, 0.08),
    ];
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <tubeGeometry args={[cableCurve, 44, 0.022, 8, false]} />
        <meshStandardMaterial color="#dce2e4" roughness={0.5} />
      </mesh>
      {/* Two earbud heads */}
      <mesh castShadow position={[-0.36, 0.04, 0.16]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial color="#f2f4f5" roughness={0.3} />
      </mesh>
      <mesh castShadow position={[-0.2, 0.04, 0.1]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial color="#f2f4f5" roughness={0.3} />
      </mesh>
      {/* Minimal charging/jack tip */}
      <mesh castShadow position={[0.08, 0.03, -0.38]} rotation={[0, 0.4, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.2, 12]} />
        <meshStandardMaterial color="#9daab0" roughness={0.3} metalness={0.7} />
      </mesh>
    </group>
  );
}

function EyeglassesProp({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Left rim */}
      <mesh castShadow position={[-0.32, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.23, 0.024, 10, 28]} />
        <meshStandardMaterial color="#2b211a" roughness={0.3} metalness={0.25} />
      </mesh>
      {/* Right rim */}
      <mesh castShadow position={[0.32, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.23, 0.024, 10, 28]} />
        <meshStandardMaterial color="#2b211a" roughness={0.3} metalness={0.25} />
      </mesh>
      {/* Lenses */}
      <mesh position={[-0.32, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.215, 24]} />
        <meshStandardMaterial color="#a8cdd1" transparent opacity={0.18} roughness={0.08} />
      </mesh>
      <mesh position={[0.32, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.215, 24]} />
        <meshStandardMaterial color="#a8cdd1" transparent opacity={0.18} roughness={0.08} />
      </mesh>
      {/* Bridge */}
      <mesh castShadow position={[0, 0.04, -0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.016, 0.016, 0.22, 8]} />
        <meshStandardMaterial color="#c99f62" roughness={0.3} metalness={0.75} />
      </mesh>
      {/* Folded temples */}
      <mesh castShadow position={[-0.52, 0.05, -0.35]} rotation={[0, -0.18, 0]}>
        <boxGeometry args={[0.032, 0.028, 0.72]} />
        <meshStandardMaterial color="#2b211a" roughness={0.35} />
      </mesh>
      <mesh castShadow position={[0.52, 0.05, -0.35]} rotation={[0, 0.18, 0]}>
        <boxGeometry args={[0.032, 0.028, 0.72]} />
        <meshStandardMaterial color="#2b211a" roughness={0.35} />
      </mesh>
    </group>
  );
}

function MemoPadProp({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.0, 0.1, 1.32]} />
        <meshStandardMaterial color="#d8cab4" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.054, -0.52]}>
        <boxGeometry args={[1.02, 0.04, 0.28]} />
        <meshStandardMaterial color="#1d546d" roughness={0.7} />
      </mesh>
    </group>
  );
}

function LanyardStrap({ position, rotation }) {
  const curve = useMemo(() => {
    const pts = [
      new THREE.Vector3(-0.08, 0.02, -0.82),
      new THREE.Vector3(-0.42, 0.02, -1.42),
      new THREE.Vector3(-0.76, 0.02, -1.18),
      new THREE.Vector3(-0.48, 0.02, -0.86),
      new THREE.Vector3(0.06, 0.02, -0.82),
    ];
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <tubeGeometry args={[curve, 40, 0.048, 8, false]} />
        <meshStandardMaterial color="#295d6e" roughness={0.82} />
      </mesh>
      <mesh castShadow position={[0, 0.04, -0.8]}>
        <boxGeometry args={[0.16, 0.04, 0.14]} />
        <meshStandardMaterial color="#c9b489" roughness={0.3} metalness={0.75} />
      </mesh>
    </group>
  );
}

function HoverLabel({ text, visible, y = 0.65 }) {
  if (!visible) return null;
  return (
    <Html position={[0, y, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }}>
      <div className="px-2.5 py-1 rounded-full bg-[#f5efe6] text-[#142026] text-[11px] font-semibold tracking-wide shadow-lg whitespace-nowrap border border-black/10">
        {text}
      </div>
    </Html>
  );
}

function DeskRig({
  activeView,
  onSelect,
  resetSignal,
  onCameraMoved,
  projects,
  laptopTabIndex,
  laptopTabOffset,
  onLaptopAction,
  experience,
  folderSpread,
  focusedSheet,
  onFocusSheet,
  onFolderAction,
  mediumPosts,
  mediumLoading,
  mediumError,
  notebookPage,
  onNotebookAction,
  books,
  bookFilter,
  bookPage,
  onBooksAction,
  onPhoneAction,
  idFlipped,
  onIdAction,
  fontsReady,
  preloadedImages,
  onSceneReady,
}) {
  const { size, gl } = useThree();
  const isPortrait = size.width < 768 || size.height > size.width * 1.08;
  const layout = isPortrait ? MOBILE_LAYOUT : DESKTOP_LAYOUT;
  const [hoveredId, setHoveredId] = useState(null);
  const [now, setNow] = useState(() => new Date());
  const sceneSignaledRef = useRef(false);

  const profileImg = preloadedImages['/assets/profile.jpg'] || null;
  const shaunImg = preloadedImages['/assets/shaun-murphy.jpg'] || null;
  const chopinImg = preloadedImages['/assets/chopin.jpg'] || null;
  const activeProject = projects[laptopTabIndex] || projects[0];
  const projectImg = activeProject?.image ? preloadedImages[activeProject.image] || null : null;

  const coverImgs = useMemo(() => {
    const map = {};
    books.forEach((b) => {
      if (preloadedImages[b.cover]) {
        map[b.isbn] = preloadedImages[b.cover];
      }
    });
    return map;
  }, [books, preloadedImages]);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, []);

  // Persistent Canvas packs (textures only; mutable hit regions live in hitsRef)
  const hitsRef = useRef({
    laptop: [],
    personal: [],
    exp: [],
    orgs: [],
    insp: [],
    notebook: [],
    books: [],
    phone: [],
    idFront: [],
    idBack: [],
  });

  const laptopPack = useMemo(() => {
    const { canvas, ctx } = createCanvas(LAPTOP_CANVAS_W, LAPTOP_CANVAS_H);
    return { canvas, ctx, tex: createHighResTexture(canvas) };
  }, []);

  const folderSheets = useMemo(() => {
    const personal = createCanvas(SHEET_W, SHEET_H);
    const exp = createCanvas(SHEET_W, SHEET_H);
    const orgs = createCanvas(SHEET_W, SHEET_H);
    const insp = createCanvas(SHEET_W, SHEET_H);
    return {
      personal: { ...personal, tex: createHighResTexture(personal.canvas) },
      exp: { ...exp, tex: createHighResTexture(exp.canvas) },
      orgs: { ...orgs, tex: createHighResTexture(orgs.canvas) },
      insp: { ...insp, tex: createHighResTexture(insp.canvas) },
    };
  }, []);

  const notebookPack = useMemo(() => {
    const { canvas, ctx } = createCanvas(NOTEBOOK_W, NOTEBOOK_H);
    return { canvas, ctx, tex: createHighResTexture(canvas) };
  }, []);

  const booksPack = useMemo(() => {
    const { canvas, ctx } = createCanvas(BOOKS_W, BOOKS_H);
    return { canvas, ctx, tex: createHighResTexture(canvas) };
  }, []);

  const toolsPack = useMemo(() => {
    const { canvas, ctx } = createCanvas(TOOLS_W, TOOLS_H);
    return { canvas, ctx, tex: createHighResTexture(canvas) };
  }, []);

  const phonePack = useMemo(() => {
    const { canvas, ctx } = createCanvas(PHONE_W, PHONE_H);
    return { canvas, ctx, tex: createHighResTexture(canvas) };
  }, []);

  const idFrontPack = useMemo(() => {
    const { canvas, ctx } = createCanvas(ID_W, ID_H);
    return { canvas, ctx, tex: createHighResTexture(canvas) };
  }, []);

  const idBackPack = useMemo(() => {
    const { canvas, ctx } = createCanvas(ID_W, ID_H);
    return { canvas, ctx, tex: createHighResTexture(canvas) };
  }, []);

  const staticTex = useMemo(() => ({
    desk: createDeskMatTexture(),
    keyboard: createKeyboardTexture(),
    folderCover: createFolderCoverTexture(),
    notebookCover: createNotebookCoverTexture(),
    laptopOff: createLaptopOffTexture(),
    phoneOff: createPhoneOffTexture(),
    spine1: createBookSpineTexture('Bumi', '#1d4d5e'),
    spine2: createBookSpineTexture('Supernova', '#754135'),
    spine3: createBookSpineTexture('Tentang Kamu', '#2d493e'),
    spine4: createBookSpineTexture('Nebula', '#384664'),
  }), []);

  useEffect(() => {
    return () => {
      laptopPack.tex.dispose();
      Object.values(folderSheets).forEach((s) => s.tex.dispose());
      notebookPack.tex.dispose();
      booksPack.tex.dispose();
      toolsPack.tex.dispose();
      phonePack.tex.dispose();
      idFrontPack.tex.dispose();
      idBackPack.tex.dispose();
      Object.values(staticTex).forEach((t) => t.dispose());
    };
  }, [laptopPack, folderSheets, notebookPack, booksPack, toolsPack, phonePack, idFrontPack, idBackPack, staticTex]);

  // Repaint dynamic CanvasTextures when state/assets/fonts change
  useEffect(() => {
    const flagTexture = (tex) => {
      tex.needsUpdate = true;
    };

    hitsRef.current.laptop = paintLaptopScreen({
      ctx: laptopPack.ctx,
      projects,
      activeIndex: laptopTabIndex,
      tabOffset: laptopTabOffset,
      projectImage: projectImg,
      now,
    });
    flagTexture(laptopPack.tex);
  }, [laptopPack, projects, laptopTabIndex, laptopTabOffset, projectImg, now, fontsReady]);

  useEffect(() => {
    const flagTexture = (tex) => {
      tex.needsUpdate = true;
    };

    hitsRef.current.personal = paintPersonalFileSheet({
      ctx: folderSheets.personal.ctx,
      profileImg,
    });
    flagTexture(folderSheets.personal.tex);

    const workEntries = experience.filter((item) => !item.company.toLowerCase().includes('himsi'));
    const orgEntries = experience.filter(
      (item) => item.company.toLowerCase().includes('himsi') || item.company.toLowerCase().includes('bangkit')
    );

    hitsRef.current.exp = paintExperienceSheet({
      ctx: folderSheets.exp.ctx,
      entries: workEntries,
      title: 'Experience & Labs',
      bgColor: '#d9e5e7',
      tabAccent: '#1d546d',
    });
    flagTexture(folderSheets.exp.tex);

    hitsRef.current.orgs = paintExperienceSheet({
      ctx: folderSheets.orgs.ctx,
      entries: orgEntries,
      title: 'Organizations',
      bgColor: '#eadfce',
      tabAccent: '#785027',
    });
    flagTexture(folderSheets.orgs.tex);

    hitsRef.current.insp = paintInspirationsSheet({
      ctx: folderSheets.insp.ctx,
      shaunImg,
      chopinImg,
    });
    flagTexture(folderSheets.insp.tex);
  }, [folderSheets, profileImg, shaunImg, chopinImg, experience, fontsReady]);

  useEffect(() => {
    const flagTexture = (tex) => {
      tex.needsUpdate = true;
    };
    hitsRef.current.notebook = paintNotebookSpread({
      ctx: notebookPack.ctx,
      posts: mediumPosts,
      loading: mediumLoading,
      error: mediumError,
      page: notebookPage,
    });
    flagTexture(notebookPack.tex);
  }, [notebookPack, mediumPosts, mediumLoading, mediumError, notebookPage, fontsReady]);

  useEffect(() => {
    const flagTexture = (tex) => {
      tex.needsUpdate = true;
    };
    hitsRef.current.books = paintBooksCatalog({
      ctx: booksPack.ctx,
      books,
      filter: bookFilter,
      page: bookPage,
      coverImages: coverImgs,
    });
    flagTexture(booksPack.tex);
  }, [booksPack, books, bookFilter, bookPage, coverImgs, fontsReady]);

  useEffect(() => {
    const flagTexture = (tex) => {
      tex.needsUpdate = true;
    };
    paintToolsSlip(toolsPack.ctx);
    flagTexture(toolsPack.tex);
  }, [toolsPack, fontsReady]);

  useEffect(() => {
    const flagTexture = (tex) => {
      tex.needsUpdate = true;
    };
    hitsRef.current.phone = paintPhoneScreen({ ctx: phonePack.ctx, now });
    flagTexture(phonePack.tex);
  }, [phonePack, now, fontsReady]);

  useEffect(() => {
    const flagTexture = (tex) => {
      tex.needsUpdate = true;
    };
    hitsRef.current.idFront = paintIdCardFront({ ctx: idFrontPack.ctx, profileImg });
    flagTexture(idFrontPack.tex);
    hitsRef.current.idBack = paintIdCardBack({ ctx: idBackPack.ctx });
    flagTexture(idBackPack.tex);
  }, [idFrontPack, idBackPack, profileImg, fontsReady]);

  // Drag-to-pan in home view
  const dragOffset = useRef(new THREE.Vector2(0, 0));
  const targetDrag = useRef(new THREE.Vector2(0, 0));
  const isDragging = useRef(false);
  const lastPtr = useRef({ x: 0, y: 0 });
  const movedNotified = useRef(false);
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    targetDrag.current.set(0, 0);
    movedNotified.current = false;
    onCameraMoved(false);
  }, [resetSignal, onCameraMoved]);

  useEffect(() => {
    const dom = gl.domElement;
    const onDown = (e) => {
      if (activeView !== 'home') return;
      isDragging.current = true;
      lastPtr.current = { x: e.clientX, y: e.clientY };
    };
    const onMove = (e) => {
      if (!isDragging.current || activeView !== 'home') return;
      const dx = e.clientX - lastPtr.current.x;
      const dy = e.clientY - lastPtr.current.y;
      lastPtr.current = { x: e.clientX, y: e.clientY };
      targetDrag.current.x = THREE.MathUtils.clamp(targetDrag.current.x - dx * 0.007, -2.2, 2.2);
      targetDrag.current.y = THREE.MathUtils.clamp(targetDrag.current.y - dy * 0.007, -1.6, 1.6);
      const moved = targetDrag.current.length() > 0.25;
      if (moved !== movedNotified.current) {
        movedNotified.current = moved;
        onCameraMoved(moved);
      }
    };
    const onUp = () => {
      isDragging.current = false;
    };
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [activeView, gl, onCameraMoved]);

  // Refs for animated 3D props
  const laptopLidRef = useRef();
  const folderCoverRef = useRef();
  const sheetPersonalRef = useRef();
  const sheetExpRef = useRef();
  const sheetOrgsRef = useRef();
  const sheetInspRef = useRef();
  const notebookGroupRef = useRef();
  const booksPanelRef = useRef();
  const toolsGroupRef = useRef();
  const phoneGroupRef = useRef();
  const idGroupRef = useRef();
  const planetRef = useRef();

  // Camera + physical prop animations
  useFrame((state, delta) => {
    if (!sceneSignaledRef.current && fontsReady && onSceneReady) {
      sceneSignaledRef.current = true;
      onSceneReady();
    }

    const dt = Math.min(delta, 0.05);
    const cam = state.camera;
    const zoomScale = isPortrait ? 1.55 : 1.0;

    if (planetRef.current) {
      planetRef.current.rotation.y += dt * 0.35;
    }

    dragOffset.current.lerp(targetDrag.current, dt * 7);

    // Camera target per activeView (pulled back comfortably so entire objects fit)
    let goalCam = [
      layout.homeCam[0] + dragOffset.current.x,
      layout.homeCam[1],
      layout.homeCam[2] + dragOffset.current.y,
    ];
    let goalLook = [dragOffset.current.x * 0.55, 0, dragOffset.current.y * 0.55];

    if (activeView === 'laptop') {
      const p = layout.laptop.pos;
      goalCam = [p[0], p[1] + 4.05 * zoomScale, p[2] - 1.56];
      goalLook = [p[0], p[1] + 0.1, p[2] - 1.62];
    } else if (activeView === 'folder') {
      const p = layout.folder.pos;
      if (focusedSheet) {
        goalCam = [p[0], p[1] + 4.95 * zoomScale, p[2] + 0.08];
        goalLook = [p[0], p[1] + 1.65, p[2]];
      } else {
        goalCam = [p[0], p[1] + (4.85 + folderSpread * 2.15) * zoomScale, p[2] + 0.12];
        goalLook = [p[0], p[1] + 0.15, p[2]];
      }
    } else if (activeView === 'notebook') {
      goalCam = [0, 5.55 * zoomScale, 0.1];
      goalLook = [0, 1.35, 0];
    } else if (activeView === 'books') {
      goalCam = [0, 5.75 * zoomScale, 0.1];
      goalLook = [0, 1.35, 0];
    } else if (activeView === 'tools') {
      goalCam = [0, 5.15 * zoomScale, 0.1];
      goalLook = [0, 1.45, 0];
    } else if (activeView === 'phone') {
      goalCam = [0, 5.05 * zoomScale, 0.1];
      goalLook = [0, 1.5, 0];
    } else if (activeView === 'id') {
      goalCam = [0, 4.15 * zoomScale, 0.1];
      goalLook = [0, 1.55, 0];
    }

    cam.position.x = THREE.MathUtils.lerp(cam.position.x, goalCam[0], dt * 5.2);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, goalCam[1], dt * 5.2);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, goalCam[2], dt * 5.2);

    lookTarget.current.x = THREE.MathUtils.lerp(lookTarget.current.x, goalLook[0], dt * 5.2);
    lookTarget.current.y = THREE.MathUtils.lerp(lookTarget.current.y, goalLook[1], dt * 5.2);
    lookTarget.current.z = THREE.MathUtils.lerp(lookTarget.current.z, goalLook[2], dt * 5.2);
    cam.lookAt(lookTarget.current);

    // Laptop lid angle: always stays >= 0 so screen NEVER clips below desk
    if (laptopLidRef.current) {
      const targetAngle = activeView === 'laptop' ? 0.0 : 0.18;
      laptopLidRef.current.rotation.x = THREE.MathUtils.lerp(
        laptopLidRef.current.rotation.x,
        targetAngle,
        dt * 6
      );
    }

    // Folder cover swings open cleanly & slides out of the way when open
    if (folderCoverRef.current) {
      const open = activeView === 'folder';
      folderCoverRef.current.rotation.z = THREE.MathUtils.lerp(
        folderCoverRef.current.rotation.z,
        open ? Math.PI * 0.98 : 0,
        dt * 6
      );
      folderCoverRef.current.visible = !open;
    }

    // Spread & click-to-focus vertical separation (zero Z-fighting!)
    const spread = activeView === 'folder' && !focusedSheet ? folderSpread : 0;
    const sheetAnimations = [
      ['personal', sheetPersonalRef, -spread * 2.15, 0.22, -spread * 0.1],
      ['exp', sheetExpRef, -spread * 0.72, 0.17, spread * 0.06],
      ['orgs', sheetOrgsRef, spread * 0.72, 0.12, -spread * 0.05],
      ['insp', sheetInspRef, spread * 2.15, 0.07, spread * 0.08],
    ];
    sheetAnimations.forEach(([key, ref, ox, oy, oz]) => {
      if (!ref.current) return;
      const isFocused = activeView === 'folder' && focusedSheet === key;
      const tx = isFocused ? 0 : ox;
      const ty = isFocused ? 1.65 : oy;
      const tz = isFocused ? 0 : oz;
      ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, tx, dt * 6);
      ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, ty, dt * 6);
      ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, tz, dt * 6);
    });

    // Lift & center focused objects
    if (notebookGroupRef.current) {
      const active = activeView === 'notebook';
      notebookGroupRef.current.position.y = THREE.MathUtils.lerp(
        notebookGroupRef.current.position.y,
        active ? 1.35 : -3.2,
        dt * 6
      );
      notebookGroupRef.current.visible = notebookGroupRef.current.position.y > -2.5;
    }

    if (booksPanelRef.current) {
      const active = activeView === 'books';
      booksPanelRef.current.position.y = THREE.MathUtils.lerp(
        booksPanelRef.current.position.y,
        active ? 1.35 : -3.2,
        dt * 6
      );
      booksPanelRef.current.visible = booksPanelRef.current.position.y > -2.5;
    }

    if (toolsGroupRef.current) {
      const active = activeView === 'tools';
      const tp = active ? [0, 1.45, 0] : layout.tools.pos;
      const tr = active ? [0, 0, 0] : layout.tools.rot;
      toolsGroupRef.current.position.x = THREE.MathUtils.lerp(toolsGroupRef.current.position.x, tp[0], dt * 6);
      toolsGroupRef.current.position.y = THREE.MathUtils.lerp(toolsGroupRef.current.position.y, tp[1], dt * 6);
      toolsGroupRef.current.position.z = THREE.MathUtils.lerp(toolsGroupRef.current.position.z, tp[2], dt * 6);
      toolsGroupRef.current.rotation.y = THREE.MathUtils.lerp(toolsGroupRef.current.rotation.y, tr[1], dt * 6);
    }

    if (phoneGroupRef.current) {
      const active = activeView === 'phone';
      const pp = active ? [0, 1.5, 0] : layout.phone.pos;
      const pr = active ? [0, 0, 0] : layout.phone.rot;
      phoneGroupRef.current.position.x = THREE.MathUtils.lerp(phoneGroupRef.current.position.x, pp[0], dt * 6);
      phoneGroupRef.current.position.y = THREE.MathUtils.lerp(phoneGroupRef.current.position.y, pp[1], dt * 6);
      phoneGroupRef.current.position.z = THREE.MathUtils.lerp(phoneGroupRef.current.position.z, pp[2], dt * 6);
      phoneGroupRef.current.rotation.y = THREE.MathUtils.lerp(phoneGroupRef.current.rotation.y, pr[1], dt * 6);
    }

    if (idGroupRef.current) {
      const active = activeView === 'id';
      const ip = active ? [0, 1.55, 0] : layout.id.pos;
      const irY = active ? 0 : layout.id.rot[1];
      const flipZ = active && idFlipped ? Math.PI : 0;
      idGroupRef.current.position.x = THREE.MathUtils.lerp(idGroupRef.current.position.x, ip[0], dt * 6);
      idGroupRef.current.position.y = THREE.MathUtils.lerp(idGroupRef.current.position.y, ip[1], dt * 6);
      idGroupRef.current.position.z = THREE.MathUtils.lerp(idGroupRef.current.position.z, ip[2], dt * 6);
      idGroupRef.current.rotation.y = THREE.MathUtils.lerp(idGroupRef.current.rotation.y, irY, dt * 6);
      idGroupRef.current.rotation.z = THREE.MathUtils.lerp(idGroupRef.current.rotation.z, flipZ, dt * 7);
    }
  });

  const handleSurfaceClick = (e, hits, w, h, handler, fallbackView) => {
    e.stopPropagation();
    if (activeView !== fallbackView) {
      onSelect(fallbackView);
      return;
    }
    const region = findHitRegion(hits, e.uv, w, h);
    if (region) handler(region.action);
  };

  return (
    <>
      <color attach="background" args={['#0e1418']} />

      {/* Warm desk lamp + cool ambient balance */}
      <ambientLight intensity={0.8} color="#dce8ec" />
      <directionalLight
        position={[4.5, 11, 3.2]}
        intensity={1.55}
        color="#ffefd8"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-7.5}
        shadow-camera-right={7.5}
        shadow-camera-top={7.5}
        shadow-camera-bottom={-7.5}
        shadow-radius={4}
      />
      <pointLight position={[-4.5, 5.5, -2.5]} intensity={0.6} color="#7eb6bd" />

      {/* Desk surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[34, 28]} />
        <meshStandardMaterial map={staticTex.desk} roughness={0.95} />
      </mesh>

      {/* Stitched desk mat */}
      <mesh position={[0, 0.015, 0.15]} receiveShadow>
        <boxGeometry args={isPortrait ? [5.6, 0.024, 10.4] : [11.8, 0.024, 7.2]} />
        <meshStandardMaterial color="#162026" roughness={0.9} />
      </mesh>

      {/* --- Atmospheric Props --- */}
      <EarphonesProp position={layout.earphones.pos} rotation={layout.earphones.rot} />
      <EyeglassesProp position={layout.glasses.pos} rotation={layout.glasses.rot} />
      <MemoPadProp position={layout.memoPad.pos} rotation={layout.memoPad.rot} />
      <PencilProp position={[layout.tools.pos[0] - 0.96, 0.08, layout.tools.pos[2] + 0.1]} rotation={[0, 1.38, 0]} />
      <LanyardStrap position={layout.id.pos} rotation={layout.id.rot} />

      {/* --- Uranus Paperweight --- */}
      <group
        position={layout.uranus.pos}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('id');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredId('uranus');
        }}
        onPointerOut={() => setHoveredId(null)}
      >
        <mesh castShadow receiveShadow position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.72, 0.74, 0.08, 32]} />
          <meshStandardMaterial color="#59402e" roughness={0.85} />
        </mesh>
        <group ref={planetRef} position={[0, 0.46, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.42, 32, 32]} />
            <meshStandardMaterial color="#70a9ad" roughness={0.34} metalness={0.12} />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, 0.25, 0.4]}>
            <torusGeometry args={[0.64, 0.018, 12, 48]} />
            <meshStandardMaterial color="#d4a259" roughness={0.38} metalness={0.52} />
          </mesh>
        </group>
        <HoverLabel text="Uranus (ID Card)" visible={activeView === 'home' && hoveredId === 'uranus'} y={1.05} />
      </group>

      {/* --- Laptop (Full CanvasTexture Browser) --- */}
      <group
        position={layout.laptop.pos}
        rotation={layout.laptop.rot}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredId('laptop');
        }}
        onPointerOut={() => setHoveredId(null)}
      >
        <mesh
          castShadow
          receiveShadow
          position={[0, 0, 0.42]}
          onClick={(e) => {
            e.stopPropagation();
            if (activeView !== 'laptop') onSelect('laptop');
          }}
        >
          <boxGeometry args={[3.45, 0.1, 2.15]} />
          <meshStandardMaterial color="#35444d" roughness={0.34} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.053, 0.42]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.22, 1.92]} />
          <meshStandardMaterial map={staticTex.keyboard} roughness={0.6} />
        </mesh>
        {/* Hinged screen lid (positive X angle keeps it above desk) */}
        <group ref={laptopLidRef} position={[0, 0.08, -0.64]} rotation={[0.18, 0, 0]}>
          <mesh castShadow receiveShadow position={[0, 0, -0.96]}>
            <boxGeometry args={[3.45, 0.08, 1.98]} />
            <meshStandardMaterial color="#1f292e" roughness={0.32} metalness={0.55} />
          </mesh>
          <mesh
            position={[0, 0.044, -0.96]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) =>
              handleSurfaceClick(
                e,
                hitsRef.current.laptop,
                LAPTOP_CANVAS_W,
                LAPTOP_CANVAS_H,
                onLaptopAction,
                'laptop'
              )
            }
          >
            <planeGeometry args={[3.22, 1.84]} />
            <meshBasicMaterial
              map={activeView === 'laptop' || hoveredId === 'laptop' ? laptopPack.tex : staticTex.laptopOff}
              toneMapped={false}
            />
          </mesh>
        </group>
        <HoverLabel text="Projects (Laptop)" visible={activeView === 'home' && hoveredId === 'laptop'} y={0.95} />
      </group>

      {/* --- Dossier Folder (Hinged Cover + 4 Spreading Sheets) --- */}
      <group
        position={layout.folder.pos}
        rotation={layout.folder.rot}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredId('folder');
        }}
        onPointerOut={() => setHoveredId(null)}
      >
        {/* Folder back base */}
        <mesh
          castShadow
          receiveShadow
          onClick={(e) => {
            e.stopPropagation();
            if (activeView !== 'folder') onSelect('folder');
          }}
        >
          <boxGeometry args={[2.75, 0.04, 2.02]} />
          <meshStandardMaterial color="#17333c" roughness={0.82} />
        </mesh>

        {/* 4 Physical Paper Sheets inside (clearly stacked in Y to avoid Z-fighting) */}
        <group ref={sheetInspRef} position={[0, 0.07, 0]}>
          <mesh
            castShadow
            receiveShadow
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              if (activeView !== 'folder') {
                onSelect('folder');
              } else if (focusedSheet !== 'insp') {
                onFocusSheet('insp');
              } else {
                handleSurfaceClick(e, hitsRef.current.insp, SHEET_W, SHEET_H, onFolderAction, 'folder');
              }
            }}
          >
            <planeGeometry args={[1.62, 2.02]} />
            <meshBasicMaterial map={folderSheets.insp.tex} toneMapped={false} />
          </mesh>
        </group>
        <group ref={sheetOrgsRef} position={[0, 0.12, 0]}>
          <mesh
            castShadow
            receiveShadow
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              if (activeView !== 'folder') {
                onSelect('folder');
              } else if (focusedSheet !== 'orgs') {
                onFocusSheet('orgs');
              } else {
                handleSurfaceClick(e, hitsRef.current.orgs, SHEET_W, SHEET_H, onFolderAction, 'folder');
              }
            }}
          >
            <planeGeometry args={[1.62, 2.02]} />
            <meshBasicMaterial map={folderSheets.orgs.tex} toneMapped={false} />
          </mesh>
        </group>
        <group ref={sheetExpRef} position={[0, 0.17, 0]}>
          <mesh
            castShadow
            receiveShadow
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              if (activeView !== 'folder') {
                onSelect('folder');
              } else if (focusedSheet !== 'exp') {
                onFocusSheet('exp');
              } else {
                handleSurfaceClick(e, hitsRef.current.exp, SHEET_W, SHEET_H, onFolderAction, 'folder');
              }
            }}
          >
            <planeGeometry args={[1.62, 2.02]} />
            <meshBasicMaterial map={folderSheets.exp.tex} toneMapped={false} />
          </mesh>
        </group>
        <group ref={sheetPersonalRef} position={[0, 0.22, 0]}>
          <mesh
            castShadow
            receiveShadow
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              if (activeView !== 'folder') {
                onSelect('folder');
              } else if (focusedSheet !== 'personal') {
                onFocusSheet('personal');
              } else {
                handleSurfaceClick(e, hitsRef.current.personal, SHEET_W, SHEET_H, onFolderAction, 'folder');
              }
            }}
          >
            <planeGeometry args={[1.62, 2.02]} />
            <meshBasicMaterial map={folderSheets.personal.tex} toneMapped={false} />
          </mesh>
        </group>

        {/* Hinged top cover (sits above top sheet at y = 0.25) */}
        <group ref={folderCoverRef} position={[-1.375, 0.25, 0]}>
          <mesh
            castShadow
            receiveShadow
            position={[1.375, 0.02, 0]}
            onClick={(e) => {
              e.stopPropagation();
              if (activeView !== 'folder') onSelect('folder');
            }}
          >
            <boxGeometry args={[2.75, 0.03, 2.02]} />
            <meshStandardMaterial color="#1e424e" roughness={0.8} />
          </mesh>
          <mesh position={[1.375, 0.038, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.72, 1.98]} />
            <meshStandardMaterial map={staticTex.folderCover} roughness={0.82} />
          </mesh>
        </group>

        <HoverLabel text="Dossier (Bio & Experience)" visible={activeView === 'home' && hoveredId === 'folder'} y={0.55} />
      </group>

      {/* --- Journal Notebook on Desk (Click lifts Open Spread) --- */}
      <group
        position={layout.notebook.pos}
        rotation={layout.notebook.rot}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('notebook');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredId('notebook');
        }}
        onPointerOut={() => setHoveredId(null)}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.14, 2.18]} />
          <meshStandardMaterial color="#e6dac7" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.073, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.56, 2.14]} />
          <meshStandardMaterial map={staticTex.notebookCover} roughness={0.78} />
        </mesh>
        <HoverLabel text="Journal (Medium)" visible={activeView === 'home' && hoveredId === 'notebook'} y={0.55} />
      </group>

      {/* Floating Open Two-Page Journal Spread */}
      <group ref={notebookGroupRef} position={[0, -3.2, 0]} visible={false}>
        <mesh
          castShadow
          rotation={[-Math.PI / 2, 0, 0]}
          onClick={(e) =>
            handleSurfaceClick(
              e,
              hitsRef.current.notebook,
              NOTEBOOK_W,
              NOTEBOOK_H,
              onNotebookAction,
              'notebook'
            )
          }
        >
          <planeGeometry args={[3.5, 2.3]} />
          <meshBasicMaterial map={notebookPack.tex} toneMapped={false} />
        </mesh>
      </group>

      {/* --- Mini Bookshelf with Upright Books --- */}
      <group
        position={layout.bookshelf.pos}
        rotation={layout.bookshelf.rot}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('books');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredId('books');
        }}
        onPointerOut={() => setHoveredId(null)}
      >
        {/* Wooden shelf base */}
        <mesh castShadow receiveShadow position={[0, 0.06, 0]}>
          <boxGeometry args={[1.95, 0.12, 1.38]} />
          <meshStandardMaterial color="#583f2e" roughness={0.82} />
        </mesh>
        {/* Bookend sides */}
        <mesh castShadow position={[-0.92, 0.42, 0]}>
          <boxGeometry args={[0.1, 0.72, 1.24]} />
          <meshStandardMaterial color="#473224" roughness={0.82} />
        </mesh>
        <mesh castShadow position={[0.92, 0.42, 0]}>
          <boxGeometry args={[0.1, 0.72, 1.24]} />
          <meshStandardMaterial color="#473224" roughness={0.82} />
        </mesh>
        {/* Upright books */}
        {[
          { x: -0.62, tex: staticTex.spine1, color: '#1d4d5e', h: 1.05 },
          { x: -0.32, tex: staticTex.spine2, color: '#754135', h: 0.96 },
          { x: -0.02, tex: staticTex.spine3, color: '#2d493e', h: 1.1 },
          { x: 0.3, tex: staticTex.spine4, color: '#384664', h: 0.98 },
          { x: 0.62, tex: staticTex.spine1, color: '#244b57', h: 0.9 },
        ].map((b, i) => (
          <group key={i} position={[b.x, 0.12 + b.h / 2, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.25, b.h, 1.04]} />
              <meshStandardMaterial color={b.color} roughness={0.72} />
            </mesh>
            <mesh position={[0, 0, 0.525]} rotation={[0, 0, Math.PI / 2]}>
              <planeGeometry args={[b.h - 0.1, 0.2]} />
              <meshStandardMaterial map={b.tex} roughness={0.72} />
            </mesh>
          </group>
        ))}
        <HoverLabel text="Bookshelf (35 Books)" visible={activeView === 'home' && hoveredId === 'books'} y={1.38} />
      </group>

      {/* Floating Bookshelf Interactive Catalog */}
      <group ref={booksPanelRef} position={[0, -3.2, 0]} visible={false}>
        <mesh
          castShadow
          rotation={[-Math.PI / 2, 0, 0]}
          onClick={(e) =>
            handleSurfaceClick(e, hitsRef.current.books, BOOKS_W, BOOKS_H, onBooksAction, 'books')
          }
        >
          <planeGeometry args={[3.1, 2.48]} />
          <meshBasicMaterial map={booksPack.tex} toneMapped={false} />
        </mesh>
      </group>

      {/* --- Tools Paper Slip (Floats up smoothly) --- */}
      <group
        ref={toolsGroupRef}
        position={layout.tools.pos}
        rotation={layout.tools.rot}
        onClick={(e) => {
          e.stopPropagation();
          if (activeView !== 'tools') onSelect('tools');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredId('tools');
        }}
        onPointerOut={() => setHoveredId(null)}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.64, 0.024, 2.05]} />
          <meshStandardMaterial color="#f2e8d9" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.62, 2.02]} />
          <meshBasicMaterial map={toolsPack.tex} toneMapped={false} />
        </mesh>
        <HoverLabel text="Tools & Stack" visible={activeView === 'home' && hoveredId === 'tools'} y={0.5} />
      </group>

      {/* --- Smartphone (Lifts up with UV-clickable Lock Screen) --- */}
      <group
        ref={phoneGroupRef}
        position={layout.phone.pos}
        rotation={layout.phone.rot}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredId('phone');
        }}
        onPointerOut={() => setHoveredId(null)}
      >
        <mesh
          castShadow
          receiveShadow
          onClick={(e) => {
            e.stopPropagation();
            if (activeView !== 'phone') onSelect('phone');
          }}
        >
          <boxGeometry args={[1.04, 0.09, 2.08]} />
          <meshStandardMaterial color="#0f1519" roughness={0.22} metalness={0.72} />
        </mesh>
        <mesh
          position={[0, 0.049, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          onClick={(e) =>
            handleSurfaceClick(e, hitsRef.current.phone, PHONE_W, PHONE_H, onPhoneAction, 'phone')
          }
        >
          <planeGeometry args={[0.96, 1.94]} />
          <meshBasicMaterial
            map={activeView === 'phone' || hoveredId === 'phone' ? phonePack.tex : staticTex.phoneOff}
            toneMapped={false}
          />
        </mesh>
        <HoverLabel text="Phone (Contact)" visible={activeView === 'home' && hoveredId === 'phone'} y={0.55} />
      </group>

      {/* --- Flippable Double-Sided ID Card --- */}
      <group
        ref={idGroupRef}
        position={layout.id.pos}
        rotation={layout.id.rot}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredId('id');
        }}
        onPointerOut={() => setHoveredId(null)}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.06, 0.032, 1.58]} />
          <meshStandardMaterial color="#182c34" roughness={0.42} metalness={0.2} />
        </mesh>
        {/* Front side */}
        <mesh
          position={[0, 0.02, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          onClick={(e) => handleSurfaceClick(e, hitsRef.current.idFront, ID_W, ID_H, onIdAction, 'id')}
        >
          <planeGeometry args={[1.02, 1.52]} />
          <meshBasicMaterial map={idFrontPack.tex} toneMapped={false} />
        </mesh>
        {/* Back side rotated by Ry(PI) so flipping card on Z leaves text upright */}
        <group rotation={[0, Math.PI, 0]}>
          <mesh
            position={[0, -0.02, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            onClick={(e) => handleSurfaceClick(e, hitsRef.current.idBack, ID_W, ID_H, onIdAction, 'id')}
          >
            <planeGeometry args={[1.02, 1.52]} />
            <meshBasicMaterial map={idBackPack.tex} toneMapped={false} />
          </mesh>
        </group>
        <HoverLabel text="ID Card (Flip)" visible={activeView === 'home' && hoveredId === 'id'} y={0.5} />
      </group>
    </>
  );
}

const DeskScene = (props) => {
  return (
    <div className="fixed inset-0 z-0 cursor-grab active:cursor-grabbing" aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 10.6, 2.3], fov: 40, near: 0.1, far: 80 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            if (!e.isTrusted) return;
            e.preventDefault();
            props.onContextLost?.();
          });
        }}
      >
        <DeskRig {...props} />
      </Canvas>
    </div>
  );
};

export default DeskScene;
