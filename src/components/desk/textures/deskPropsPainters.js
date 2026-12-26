import { createCanvas, createHighResTexture, drawCoverImage, drawWrappedText } from '../canvasHitTest';
import { CONTACT_LINKS, SKILL_CATEGORIES } from '../../../data/skillsData';

export const TOOLS_W = 1024;
export const TOOLS_H = 1280;
export const PHONE_W = 640;
export const PHONE_H = 1280;
export const ID_W = 640;
export const ID_H = 960;

export const createDeskMatTexture = () => {
  const { canvas, ctx } = createCanvas(512, 512);
  ctx.fillStyle = '#12191e';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18000; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const alpha = Math.random() * 0.032;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha * 1.4})`;
    ctx.fillRect(x, y, 2, 1);
  }
  return createHighResTexture(canvas, [4, 4]);
};

export const createKeyboardTexture = () => {
  const { canvas, ctx } = createCanvas(640, 400);
  ctx.fillStyle = '#253138';
  ctx.fillRect(0, 0, 640, 400);

  ctx.fillStyle = '#131a1e';
  ctx.beginPath();
  ctx.roundRect(30, 28, 580, 224, 12);
  ctx.fill();

  const rows = [14, 14, 13, 12, 8];
  rows.forEach((cols, r) => {
    const y = 40 + r * 41;
    const keyW = (552 - (cols - 1) * 5) / cols;
    for (let c = 0; c < cols; c += 1) {
      const x = 44 + c * (keyW + 5);
      ctx.fillStyle = '#28343b';
      ctx.beginPath();
      ctx.roundRect(x, y, keyW, 33, 5);
      ctx.fill();
    }
  });

  ctx.fillStyle = '#1b252a';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(212, 276, 216, 98, 12);
  ctx.fill();
  ctx.stroke();

  return createHighResTexture(canvas);
};

export const createFolderCoverTexture = () => {
  const { canvas, ctx } = createCanvas(1024, 760);
  ctx.fillStyle = '#1e424e';
  ctx.fillRect(0, 0, 1024, 760);

  for (let i = 0; i < 12000; i += 1) {
    const x = Math.random() * 1024;
    const y = Math.random() * 760;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.032)' : 'rgba(0,0,0,0.045)';
    ctx.fillRect(x, y, 2, 2);
  }

  ctx.strokeStyle = 'rgba(243,236,226,0.24)';
  ctx.lineWidth = 4;
  ctx.strokeRect(44, 44, 936, 672);

  ctx.fillStyle = '#f3ece2';
  ctx.beginPath();
  ctx.roundRect(92, 106, 330, 74, 8);
  ctx.fill();
  ctx.fillStyle = '#162931';
  ctx.font = '600 28px "DM Mono", monospace';
  ctx.fillText('PERSONAL FILE', 124, 154);

  ctx.fillStyle = '#f4efe8';
  ctx.font = '400 154px "Instrument Serif", Georgia, serif';
  ctx.fillText('Dossier', 92, 434);

  ctx.fillStyle = '#d4a259';
  ctx.font = '500 40px "DM Sans", sans-serif';
  ctx.fillText('Axel • Bio, Experience & Orgs', 98, 504);

  ctx.fillStyle = 'rgba(243,236,226,0.62)';
  ctx.font = '500 26px "DM Mono", monospace';
  ctx.fillText('ITENAS  /  HIMSI  /  BANGKIT', 98, 636);

  return createHighResTexture(canvas);
};

export const createNotebookCoverTexture = () => {
  const { canvas, ctx } = createCanvas(640, 880);
  ctx.fillStyle = '#2c3d3f';
  ctx.fillRect(0, 0, 640, 880);

  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(0, 0, 42, 880);

  ctx.strokeStyle = 'rgba(212,162,89,0.5)';
  ctx.lineWidth = 3;
  ctx.strokeRect(64, 54, 520, 772);

  ctx.fillStyle = '#f4efe8';
  ctx.font = '400 112px "Instrument Serif", Georgia, serif';
  ctx.fillText('Journal', 110, 340);

  ctx.fillStyle = '#d4a259';
  ctx.font = '600 46px "Caveat", cursive';
  ctx.fillText('essays, poetry & stories', 112, 420);
  ctx.fillStyle = '#b4c6c8';
  ctx.font = '500 24px "DM Mono", monospace';
  ctx.fillText('@PARNASSUXX', 112, 748);

  return createHighResTexture(canvas);
};

export const paintToolsSlip = (ctx) => {
  ctx.fillStyle = '#f2e8d9';
  ctx.fillRect(0, 0, TOOLS_W, TOOLS_H);

  // Tape across top
  ctx.fillStyle = 'rgba(95, 149, 152, 0.58)';
  ctx.fillRect(362, 0, 300, 56);

  ctx.fillStyle = '#172529';
  ctx.font = '700 94px "Caveat", cursive';
  ctx.fillText('tools & stack', 82, 168);

  ctx.strokeStyle = '#5f9598';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(82, 194);
  ctx.lineTo(540, 188);
  ctx.stroke();

  let y = 278;
  SKILL_CATEGORIES.forEach((group) => {
    ctx.fillStyle = '#1d546d';
    ctx.font = '600 24px "DM Mono", monospace';
    ctx.fillText(group.title.toUpperCase(), 82, y);

    ctx.fillStyle = '#243439';
    ctx.font = '500 32px "DM Sans", sans-serif';
    y = drawWrappedText(ctx, group.items.join('  •  '), 82, y + 48, TOOLS_W - 164, 44, 3);

    ctx.strokeStyle = 'rgba(29,84,109,0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(82, y + 20);
    ctx.lineTo(TOOLS_W - 82, y + 20);
    ctx.stroke();

    y += 72;
  });

  return [];
};

export const createPhoneOffTexture = () => {
  const { canvas, ctx } = createCanvas(PHONE_W, PHONE_H);
  const bg = ctx.createLinearGradient(0, 0, PHONE_W, PHONE_H);
  bg.addColorStop(0, '#070a0d');
  bg.addColorStop(0.5, '#0b1015');
  bg.addColorStop(1, '#05080a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, PHONE_W, PHONE_H);

  // Subtle diagonal glass reflection
  const sheen = ctx.createLinearGradient(0, 0, PHONE_W, PHONE_H * 0.7);
  sheen.addColorStop(0, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0.03)');
  sheen.addColorStop(0.55, 'rgba(255,255,255,0.06)');
  sheen.addColorStop(0.65, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, PHONE_W, PHONE_H);

  // Very subtle speaker notch
  ctx.fillStyle = '#020304';
  ctx.beginPath();
  ctx.roundRect(PHONE_W / 2 - 70, 22, 140, 22, 11);
  ctx.fill();

  return createHighResTexture(canvas);
};

export const paintPhoneScreen = ({ ctx, now }) => {
  const hitRegions = [];

  const bg = ctx.createLinearGradient(0, 0, 0, PHONE_H);
  bg.addColorStop(0, '#0f2833');
  bg.addColorStop(0.55, '#12313d');
  bg.addColorStop(1, '#081217');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, PHONE_W, PHONE_H);

  // Status bar
  ctx.fillStyle = '#d4e1e5';
  ctx.font = '600 22px "DM Sans", sans-serif';
  ctx.fillText('AXEL', 42, 48);
  ctx.textAlign = 'right';
  ctx.fillText('5G  100%', PHONE_W - 42, 48);

  // Lock screen clock
  ctx.textAlign = 'center';
  ctx.fillStyle = '#b9c9ce';
  ctx.font = '500 28px "DM Sans", sans-serif';
  ctx.fillText(
    now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
    PHONE_W / 2,
    134
  );

  ctx.fillStyle = '#f4efe8';
  ctx.font = '600 132px "DM Sans", sans-serif';
  ctx.fillText(
    now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
    PHONE_W / 2,
    256
  );

  ctx.fillStyle = '#5f9598';
  ctx.font = '500 22px "DM Mono", monospace';
  ctx.fillText('INDONESIA (REMOTE)', PHONE_W / 2, 300);

  // Contact notifications
  ctx.textAlign = 'left';
  let y = 358;
  CONTACT_LINKS.forEach((item) => {
    const h = 104;
    ctx.fillStyle = 'rgba(22, 40, 49, 0.9)';
    ctx.beginPath();
    ctx.roundRect(36, y, PHONE_W - 72, h, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // App badge circle
    ctx.fillStyle = '#1d546d';
    ctx.beginPath();
    ctx.roundRect(58, y + 22, 60, 60, 16);
    ctx.fill();
    ctx.fillStyle = '#f4efe8';
    ctx.font = '700 24px "DM Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(item.label.slice(0, 2).toUpperCase(), 88, y + 61);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#f4efe8';
    ctx.font = '600 26px "DM Sans", sans-serif';
    ctx.fillText(item.label, 140, y + 46);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#8fa3aa';
    ctx.font = '400 20px "DM Sans", sans-serif';
    ctx.fillText(item.time, PHONE_W - 60, y + 44);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#b9c9ce';
    ctx.font = '400 22px "DM Sans", sans-serif';
    ctx.fillText(item.handle, 140, y + 80);

    hitRegions.push({
      id: `phone-${item.id}`,
      x: 36,
      y,
      w: PHONE_W - 72,
      h,
      action: item.download
        ? { type: 'download', url: item.href, filename: item.download }
        : { type: 'openUrl', url: item.href },
    });

    y += h + 18;
  });

  // Write a Message button (opens minimal Web3Forms card per Opsi 1)
  ctx.fillStyle = '#f3ece2';
  ctx.beginPath();
  ctx.roundRect(36, y + 12, PHONE_W - 72, 92, 24);
  ctx.fill();
  ctx.fillStyle = '#142026';
  ctx.font = '700 28px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Write a Message', PHONE_W / 2, y + 68);
  hitRegions.push({
    id: 'phone-compose',
    x: 36,
    y: y + 12,
    w: PHONE_W - 72,
    h: 92,
    action: { type: 'openMessageComposer' },
  });

  // Home indicator bar
  ctx.fillStyle = 'rgba(244,239,232,0.55)';
  ctx.beginPath();
  ctx.roundRect(PHONE_W / 2 - 96, PHONE_H - 36, 192, 10, 5);
  ctx.fill();

  return hitRegions;
};

export const paintIdCardFront = ({ ctx, profileImg }) => {
  const hitRegions = [];
  ctx.fillStyle = '#14252c';
  ctx.fillRect(0, 0, ID_W, ID_H);

  ctx.fillStyle = '#5f9598';
  ctx.fillRect(0, 0, ID_W, 110);
  ctx.fillStyle = '#0e191d';
  ctx.font = '600 28px "DM Mono", monospace';
  ctx.fillText('ID / PRESS PASS', 42, 66);

  ctx.textAlign = 'right';
  ctx.fillText('FLIP ↻', ID_W - 42, 66);
  ctx.textAlign = 'left';

  // Circular portrait
  ctx.save();
  ctx.beginPath();
  ctx.arc(ID_W / 2, 310, 128, 0, Math.PI * 2);
  ctx.clip();
  drawCoverImage(ctx, profileImg, ID_W / 2 - 128, 182, 256, 256);
  ctx.restore();

  ctx.strokeStyle = '#d4a259';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(ID_W / 2, 310, 130, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f4efe8';
  ctx.font = '400 112px "Instrument Serif", Georgia, serif';
  ctx.fillText('Axel', ID_W / 2, 558);

  ctx.fillStyle = '#b4c6ca';
  ctx.font = '500 26px "DM Mono", monospace';
  ctx.fillText('Muhammad Axel Syahwin', ID_W / 2, 608);

  ctx.fillStyle = '#d8e1e4';
  ctx.font = '500 32px "DM Sans", sans-serif';
  ctx.fillText('Full-Stack Developer', ID_W / 2, 678);
  ctx.fillText('& Creative Writer', ID_W / 2, 718);

  // Barcode
  ctx.fillStyle = '#f3ece2';
  for (let i = 0; i < 42; i += 1) {
    const w = i % 3 === 0 ? 6 : i % 2 === 0 ? 3 : 2;
    ctx.fillRect(108 + i * 10, 796, w, 78);
  }

  ctx.textAlign = 'left';
  hitRegions.push({ id: 'id-flip', x: 0, y: 0, w: ID_W, h: ID_H, action: { type: 'flipId' } });
  return hitRegions;
};

export const paintIdCardBack = ({ ctx }) => {
  const hitRegions = [];
  ctx.fillStyle = '#14252c';
  ctx.fillRect(0, 0, ID_W, ID_H);

  ctx.fillStyle = '#d4a259';
  ctx.fillRect(0, 0, ID_W, 110);
  ctx.fillStyle = '#142026';
  ctx.font = '600 28px "DM Mono", monospace';
  ctx.fillText('BACK SIDE', 42, 66);

  ctx.textAlign = 'right';
  ctx.fillText('FLIP ↻', ID_W - 42, 66);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#f4efe8';
  ctx.font = '400 58px "Instrument Serif", Georgia, serif';
  ctx.fillText('About this desk', 56, 224);

  ctx.fillStyle = '#c8d6da';
  ctx.font = '400 29px "DM Sans", sans-serif';
  drawWrappedText(
    ctx,
    'Information Systems graduate from ITENAS (GPA 3.78). IT Application Support at PT Praweda Sarana Informatika, building software and writing essays.',
    56,
    296,
    ID_W - 112,
    44,
    5
  );

  ctx.fillStyle = '#8fa3aa';
  ctx.font = '500 23px "DM Mono", monospace';
  drawWrappedText(
    ctx,
    'Signature motif: Uranus paperweight resting on the wooden coaster.',
    56,
    546,
    ID_W - 112,
    34,
    3
  );

  // Download CV button
  ctx.fillStyle = '#f3ece2';
  ctx.beginPath();
  ctx.roundRect(56, 706, ID_W - 112, 86, 18);
  ctx.fill();
  ctx.fillStyle = '#142026';
  ctx.font = '700 28px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Download CV (PDF)', ID_W / 2, 759);
  hitRegions.push({
    id: 'id-cv',
    x: 56,
    y: 706,
    w: ID_W - 112,
    h: 86,
    action: { type: 'download', url: '/assets/cv.pdf', filename: 'Axel_CV.pdf' },
  });

  // Tap anywhere else to flip back
  hitRegions.unshift({ id: 'id-flip-back', x: 0, y: 0, w: ID_W, h: ID_H, action: { type: 'flipId' } });
  ctx.textAlign = 'left';
  return hitRegions;
};

export const createBookSpineTexture = (title, bgColor, textColor = '#f4efe8') => {
  const { canvas, ctx } = createCanvas(512, 96);
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 96);
  ctx.fillStyle = 'rgba(212,162,89,0.55)';
  ctx.fillRect(36, 0, 8, 96);
  ctx.fillRect(468, 0, 8, 96);
  ctx.fillStyle = textColor;
  ctx.font = '600 32px "Instrument Serif", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 58);
  return createHighResTexture(canvas);
};

