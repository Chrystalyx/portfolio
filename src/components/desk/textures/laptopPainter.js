import { createCanvas, createHighResTexture, drawCoverImage, drawWrappedText, truncateText } from '../canvasHitTest';

export const LAPTOP_CANVAS_W = 1600;
export const LAPTOP_CANVAS_H = 1000;

export const createLaptopOffTexture = () => {
  const { canvas, ctx } = createCanvas(LAPTOP_CANVAS_W, LAPTOP_CANVAS_H);
  const bg = ctx.createLinearGradient(0, 0, LAPTOP_CANVAS_W, LAPTOP_CANVAS_H);
  bg.addColorStop(0, '#070a0d');
  bg.addColorStop(0.55, '#0b1015');
  bg.addColorStop(1, '#05080a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, LAPTOP_CANVAS_W, LAPTOP_CANVAS_H);

  // Subtle diagonal glass reflection
  const sheen = ctx.createLinearGradient(0, 0, LAPTOP_CANVAS_W * 0.85, LAPTOP_CANVAS_H);
  sheen.addColorStop(0, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.42, 'rgba(255,255,255,0.025)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0.055)');
  sheen.addColorStop(0.58, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, LAPTOP_CANVAS_W, LAPTOP_CANVAS_H);

  return createHighResTexture(canvas);
};

export const paintLaptopScreen = ({
  ctx,
  projects,
  activeIndex,
  tabOffset,
  projectImage,
  now,
}) => {
  const W = LAPTOP_CANVAS_W;
  const H = LAPTOP_CANVAS_H;
  const hitRegions = [];
  const active = projects[activeIndex] || projects[0];

  // Browser shell background
  ctx.fillStyle = '#0e161b';
  ctx.fillRect(0, 0, W, H);

  // Top tab strip
  ctx.fillStyle = '#162229';
  ctx.fillRect(0, 0, W, 68);

  // Prev / Next tab scroll buttons
  ctx.fillStyle = '#1f3039';
  ctx.beginPath();
  ctx.roundRect(14, 14, 42, 42, 10);
  ctx.fill();
  ctx.fillStyle = tabOffset > 0 ? '#f4efe8' : '#5f737a';
  ctx.font = '600 24px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('‹', 35, 43);
  if (tabOffset > 0) {
    hitRegions.push({ id: 'tab-prev', x: 14, y: 14, w: 42, h: 42, action: { type: 'tabPrev' } });
  }

  const maxVisibleTabs = 5;
  const visible = projects.slice(tabOffset, tabOffset + maxVisibleTabs);
  const tabStartX = 68;
  const tabAreaW = W - 136;
  const tabGap = 8;
  const tabW = Math.floor((tabAreaW - tabGap * (maxVisibleTabs - 1)) / maxVisibleTabs);

  ctx.textAlign = 'left';
  visible.forEach((proj, idx) => {
    const globalIdx = tabOffset + idx;
    const isCurrent = globalIdx === activeIndex;
    const x = tabStartX + idx * (tabW + tabGap);
    ctx.fillStyle = isCurrent ? '#0e161b' : '#1d2d36';
    ctx.beginPath();
    ctx.roundRect(x, 12, tabW, 56, [12, 12, 0, 0]);
    ctx.fill();

    if (isCurrent) {
      ctx.fillStyle = '#5f9598';
      ctx.fillRect(x, 12, tabW, 4);
    }

    ctx.fillStyle = isCurrent ? '#f4efe8' : '#9ab0b8';
    ctx.font = `${isCurrent ? '600' : '500'} 21px "DM Sans", sans-serif`;
    ctx.fillText(truncateText(ctx, proj.title, tabW - 32), x + 18, 48);
    hitRegions.push({
      id: `tab-${globalIdx}`,
      x,
      y: 12,
      w: tabW,
      h: 56,
      action: { type: 'selectTab', index: globalIdx },
    });
  });

  // Next tab scroll button
  const hasNext = tabOffset + maxVisibleTabs < projects.length;
  ctx.fillStyle = '#1f3039';
  ctx.beginPath();
  ctx.roundRect(W - 56, 14, 42, 42, 10);
  ctx.fill();
  ctx.fillStyle = hasNext ? '#f4efe8' : '#5f737a';
  ctx.font = '600 24px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('›', W - 35, 43);
  if (hasNext) {
    hitRegions.push({ id: 'tab-next', x: W - 56, y: 14, w: 42, h: 42, action: { type: 'tabNext' } });
  }

  // URL bar
  ctx.textAlign = 'left';
  ctx.fillStyle = '#121d23';
  ctx.fillRect(0, 68, W, 56);
  ctx.fillStyle = '#0a1014';
  ctx.beginPath();
  ctx.roundRect(26, 78, W - 210, 36, 18);
  ctx.fill();
  ctx.fillStyle = '#5f9598';
  ctx.font = '500 18px "DM Mono", monospace';
  ctx.fillText(`https://axel.dev/projects/${active.title.toLowerCase()}`, 48, 102);

  // Category badge on right
  ctx.fillStyle = '#20323c';
  ctx.beginPath();
  ctx.roundRect(W - 168, 78, 142, 36, 18);
  ctx.fill();
  ctx.fillStyle = '#d4a259';
  ctx.font = '600 17px "DM Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(active.category.toUpperCase(), W - 97, 102);

  // Content area: Left screenshot, Right case study
  ctx.textAlign = 'left';
  const imgX = 54;
  const imgY = 176;
  const imgW = 730;
  const imgH = 470;

  // Frame shadow / border
  ctx.fillStyle = '#080e11';
  ctx.beginPath();
  ctx.roundRect(imgX - 4, imgY - 4, imgW + 8, imgH + 8, 22);
  ctx.fill();
  drawCoverImage(ctx, projectImage, imgX, imgY, imgW, imgH, 18);
  ctx.strokeStyle = 'rgba(95, 149, 152, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(imgX, imgY, imgW, imgH, 18);
  ctx.stroke();

  // Action buttons under screenshot
  const btnY = 682;
  ctx.fillStyle = '#f3ece2';
  ctx.beginPath();
  ctx.roundRect(imgX, btnY, 260, 62, 14);
  ctx.fill();
  ctx.fillStyle = '#121d23';
  ctx.font = '600 22px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Open on GitHub  ↗', imgX + 130, btnY + 39);
  if (active.repo) {
    hitRegions.push({
      id: 'open-repo',
      x: imgX,
      y: btnY,
      w: 260,
      h: 62,
      action: { type: 'openUrl', url: active.repo },
    });
  }

  if (active.link) {
    ctx.fillStyle = '#1d546d';
    ctx.beginPath();
    ctx.roundRect(imgX + 282, btnY, 220, 62, 14);
    ctx.fill();
    ctx.fillStyle = '#f4efe8';
    ctx.fillText('Live Site  ↗', imgX + 392, btnY + 39);
    hitRegions.push({
      id: 'open-live',
      x: imgX + 282,
      y: btnY,
      w: 220,
      h: 62,
      action: { type: 'openUrl', url: active.link },
    });
  }

  // Right column typography
  ctx.textAlign = 'left';
  const rx = 838;
  const rw = W - rx - 58;

  ctx.fillStyle = '#5f9598';
  ctx.font = '600 18px "DM Mono", monospace';
  ctx.fillText(
    `PROJECT ${String(activeIndex + 1).padStart(2, '0')} OF ${String(projects.length).padStart(2, '0')}`,
    rx,
    210
  );

  ctx.fillStyle = '#f4efe8';
  ctx.font = '400 84px "Instrument Serif", Georgia, serif';
  ctx.fillText(truncateText(ctx, active.title, rw), rx, 296);

  ctx.fillStyle = '#e7dfd4';
  ctx.font = '500 28px "DM Sans", sans-serif';
  let cursorY = drawWrappedText(ctx, active.tagline, rx, 360, rw, 38, 2);

  ctx.fillStyle = '#b4c2c7';
  ctx.font = '400 24px "DM Sans", sans-serif';
  cursorY = drawWrappedText(ctx, active.desc, rx, cursorY + 22, rw, 35, 5);

  // Tech stack chips
  ctx.fillStyle = '#8fa3aa';
  ctx.font = '600 17px "DM Mono", monospace';
  ctx.fillText('BUILT WITH', rx, Math.max(cursorY + 36, 566));

  let chipX = rx;
  let chipY = Math.max(cursorY + 56, 586);
  ctx.font = '500 20px "DM Sans", sans-serif';
  active.languages.forEach((tech) => {
    const textW = ctx.measureText(tech).width;
    const chipW = textW + 34;
    if (chipX + chipW > rx + rw) {
      chipX = rx;
      chipY += 50;
    }
    ctx.fillStyle = '#182830';
    ctx.beginPath();
    ctx.roundRect(chipX, chipY, chipW, 40, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#dde6e9';
    ctx.fillText(tech, chipX + 17, chipY + 27);
    chipX += chipW + 12;
  });

  // Subtle navigation dots near bottom
  const dotY = 858;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#8fa3aa';
  ctx.font = '500 18px "DM Mono", monospace';
  ctx.fillText('CLICK TABS ABOVE TO SWITCH PROJECTS', rx, dotY);

  // Windows-inspired studio taskbar
  ctx.fillStyle = '#090e12';
  ctx.fillRect(0, H - 64, W, 64);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.moveTo(0, H - 64);
  ctx.lineTo(W, H - 64);
  ctx.stroke();

  // Pinned dock icons on taskbar
  const icons = ['#5f9598', '#d4a259', '#3b6d7c', '#c78c62', '#6c8791'];
  icons.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(W / 2 - 110 + i * 48, H - 46, 28, 28, 7);
    ctx.fill();
  });

  // Live clock
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' });
  ctx.textAlign = 'right';
  ctx.fillStyle = '#f4efe8';
  ctx.font = '500 18px "DM Mono", monospace';
  ctx.fillText(timeStr, W - 28, H - 36);
  ctx.fillStyle = '#99adb4';
  ctx.font = '400 15px "DM Mono", monospace';
  ctx.fillText(dateStr, W - 28, H - 15);

  return hitRegions;
};

