import { drawWrappedText, truncateText } from '../canvasHitTest';

export const NOTEBOOK_W = 1400;
export const NOTEBOOK_H = 920;

const cleanExcerpt = (html) => {
  const tmp = document.createElement('div');
  tmp.innerHTML = (html || '').replace(/<\/(p|figcaption|h[1-6]|div)>/gi, ' </$1>');
  return (tmp.textContent || tmp.innerText || '')
    .replace(/Photo by[\s\S]*?on Unsplash\s*/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
};

export const paintNotebookSpread = ({
  ctx,
  posts,
  loading,
  error,
  page,
  mediumUsername = 'Parnassuxx',
}) => {
  const hitRegions = [];

  // Cream open journal spread
  ctx.fillStyle = '#f2e9db';
  ctx.fillRect(0, 0, NOTEBOOK_W, NOTEBOOK_H);

  // Center crease shadow
  const crease = ctx.createLinearGradient(NOTEBOOK_W / 2 - 44, 0, NOTEBOOK_W / 2 + 44, 0);
  crease.addColorStop(0, 'rgba(0,0,0,0)');
  crease.addColorStop(0.5, 'rgba(20, 28, 32, 0.22)');
  crease.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = crease;
  ctx.fillRect(NOTEBOOK_W / 2 - 44, 0, 88, NOTEBOOK_H);

  // Faint horizontal ruling
  ctx.strokeStyle = 'rgba(29,84,109,0.11)';
  ctx.lineWidth = 1.5;
  for (let y = 136; y < NOTEBOOK_H - 96; y += 36) {
    ctx.beginPath();
    ctx.moveTo(46, y);
    ctx.lineTo(NOTEBOOK_W / 2 - 36, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(NOTEBOOK_W / 2 + 36, y);
    ctx.lineTo(NOTEBOOK_W - 46, y);
    ctx.stroke();
  }

  // Amber bookmark ribbon in corner
  ctx.fillStyle = '#d4a259';
  ctx.fillRect(NOTEBOOK_W - 88, 0, 28, 72);

  // Header left page
  ctx.fillStyle = '#1d546d';
  ctx.font = '600 32px "Caveat", cursive';
  ctx.fillText(`@${mediumUsername}`, 56, 62);

  ctx.fillStyle = '#172529';
  ctx.font = '400 64px "Instrument Serif", Georgia, serif';
  ctx.fillText('Journal & Essays', 56, 122);

  // Read on Medium button top-right
  ctx.fillStyle = '#172529';
  ctx.beginPath();
  ctx.roundRect(NOTEBOOK_W - 310, 48, 200, 48, 10);
  ctx.fill();
  ctx.fillStyle = '#f4efe8';
  ctx.font = '600 18px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Open Medium  ↗', NOTEBOOK_W - 210, 79);
  hitRegions.push({
    id: 'open-medium',
    x: NOTEBOOK_W - 310,
    y: 48,
    w: 200,
    h: 48,
    action: { type: 'openUrl', url: `https://medium.com/@${mediumUsername}` },
  });
  ctx.textAlign = 'left';

  if (loading) {
    ctx.fillStyle = '#4a5d63';
    ctx.font = '500 26px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Fetching latest essays from Medium...', NOTEBOOK_W / 2, NOTEBOOK_H / 2);
    ctx.textAlign = 'left';
    return hitRegions;
  }

  if (error) {
    ctx.fillStyle = '#803429';
    ctx.font = '600 26px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Could not reach Medium RSS right now.', NOTEBOOK_W / 2, 410);
    ctx.fillStyle = '#1d546d';
    ctx.beginPath();
    ctx.roundRect(NOTEBOOK_W / 2 - 110, 456, 220, 56, 12);
    ctx.fill();
    ctx.fillStyle = '#f4efe8';
    ctx.font = '600 22px "DM Sans", sans-serif';
    ctx.fillText('Retry Feed', NOTEBOOK_W / 2, 492);
    hitRegions.push({
      id: 'retry-medium',
      x: NOTEBOOK_W / 2 - 110,
      y: 456,
      w: 220,
      h: 56,
      action: { type: 'retryMedium' },
    });
    ctx.textAlign = 'left';
    return hitRegions;
  }

  if (!posts.length) {
    ctx.fillStyle = '#4a5d63';
    ctx.font = '500 26px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No published essays found yet.', NOTEBOOK_W / 2, NOTEBOOK_H / 2);
    ctx.textAlign = 'left';
    return hitRegions;
  }

  const perPage = 4;
  const totalPages = Math.max(1, Math.ceil(posts.length / perPage));
  const safePage = Math.min(page, totalPages - 1);
  const slice = posts.slice(safePage * perPage, safePage * perPage + perPage);

  slice.forEach((post, idx) => {
    const isRightPage = idx >= 2;
    const row = idx % 2;
    const cardX = isRightPage ? NOTEBOOK_W / 2 + 42 : 56;
    const cardY = 178 + row * 316;
    const cardW = NOTEBOOK_W / 2 - 98;
    const cardH = 282;

    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(29,84,109,0.18)';
    ctx.lineWidth = 2;
    ctx.stroke();

    const dateLabel = new Date(post.pubDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    ctx.fillStyle = '#1d546d';
    ctx.font = '600 18px "DM Mono", monospace';
    ctx.fillText(dateLabel, cardX + 26, cardY + 42);

    ctx.fillStyle = '#172529';
    ctx.font = '400 38px "Instrument Serif", Georgia, serif';
    const nextY = drawWrappedText(ctx, post.title, cardX + 26, cardY + 92, cardW - 52, 42, 2);

    ctx.fillStyle = '#3b4c52';
    ctx.font = '400 21px "DM Sans", sans-serif';
    drawWrappedText(
      ctx,
      truncateText(ctx, cleanExcerpt(post.description), 280),
      cardX + 26,
      Math.max(nextY + 14, cardY + 178),
      cardW - 52,
      29,
      3
    );

    hitRegions.push({
      id: `post-${safePage * perPage + idx}`,
      x: cardX,
      y: cardY,
      w: cardW,
      h: cardH,
      action: { type: 'openUrl', url: post.link },
    });
  });

  // Pagination footer
  ctx.fillStyle = '#4a5d63';
  ctx.font = '500 20px "DM Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`PAGE ${safePage + 1} / ${totalPages}`, NOTEBOOK_W / 2, NOTEBOOK_H - 42);

  if (safePage > 0) {
    ctx.fillStyle = '#1d546d';
    ctx.beginPath();
    ctx.roundRect(56, NOTEBOOK_H - 76, 150, 48, 10);
    ctx.fill();
    ctx.fillStyle = '#f4efe8';
    ctx.font = '600 19px "DM Sans", sans-serif';
    ctx.fillText('← Prev', 131, NOTEBOOK_H - 45);
    hitRegions.push({
      id: 'nb-prev',
      x: 56,
      y: NOTEBOOK_H - 76,
      w: 150,
      h: 48,
      action: { type: 'nbPrev' },
    });
  }

  if (safePage < totalPages - 1) {
    ctx.fillStyle = '#1d546d';
    ctx.beginPath();
    ctx.roundRect(NOTEBOOK_W - 206, NOTEBOOK_H - 76, 150, 48, 10);
    ctx.fill();
    ctx.fillStyle = '#f4efe8';
    ctx.font = '600 19px "DM Sans", sans-serif';
    ctx.fillText('Next →', NOTEBOOK_W - 131, NOTEBOOK_H - 45);
    hitRegions.push({
      id: 'nb-next',
      x: NOTEBOOK_W - 206,
      y: NOTEBOOK_H - 76,
      w: 150,
      h: 48,
      action: { type: 'nbNext' },
    });
  }

  ctx.textAlign = 'left';
  return hitRegions;
};

