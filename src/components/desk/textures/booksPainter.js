import { drawCoverImage, truncateText } from '../canvasHitTest';

export const BOOKS_W = 1280;
export const BOOKS_H = 1024;

export const paintBooksCatalog = ({ ctx, books, filter, page, coverImages }) => {
  const hitRegions = [];

  ctx.fillStyle = '#132026';
  ctx.fillRect(0, 0, BOOKS_W, BOOKS_H);

  ctx.strokeStyle = 'rgba(212,162,89,0.28)';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, BOOKS_W - 40, BOOKS_H - 40);

  ctx.fillStyle = '#d4a259';
  ctx.font = '600 20px "DM Mono", monospace';
  ctx.fillText('PERSONAL LIBRARY', 56, 74);

  ctx.fillStyle = '#f4efe8';
  ctx.font = '400 62px "Instrument Serif", Georgia, serif';
  ctx.fillText('Bookshelf', 56, 134);

  // Filter buttons
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'favorites', label: 'Favorites' },
    { id: 'read', label: 'Read' },
  ];
  filters.forEach((f, idx) => {
    const x = BOOKS_W - 446 + idx * 132;
    const isActive = f.id === filter;
    ctx.fillStyle = isActive ? '#d4a259' : '#1d2f38';
    ctx.beginPath();
    ctx.roundRect(x, 76, 118, 48, 12);
    ctx.fill();
    ctx.fillStyle = isActive ? '#132026' : '#d5e0e4';
    ctx.font = '600 20px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(f.label, x + 59, 108);
    hitRegions.push({
      id: `filter-${f.id}`,
      x,
      y: 76,
      w: 118,
      h: 48,
      action: { type: 'bookFilter', filter: f.id },
    });
  });

  const filtered = filter === 'all' ? books : books.filter((b) => b.category === filter);
  const perPage = 8;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages - 1);
  const slice = filtered.slice(safePage * perPage, safePage * perPage + perPage);

  ctx.textAlign = 'left';
  const startX = 64;
  const startY = 186;
  const colW = 272;
  const rowH = 360;
  const gapX = 20;

  slice.forEach((book, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const x = startX + col * (colW + gapX);
    const y = startY + row * rowH;

    ctx.fillStyle = '#1b2b33';
    ctx.beginPath();
    ctx.roundRect(x, y, colW, 336, 14);
    ctx.fill();

    drawCoverImage(ctx, coverImages[book.isbn] || null, x + 16, y + 16, colW - 32, 260, 8);

    ctx.fillStyle = '#ebe4d9';
    ctx.font = '500 18px "DM Sans", sans-serif';
    ctx.fillText(truncateText(ctx, book.title, colW - 32), x + 16, y + 308);
  });

  // Pagination controls
  ctx.fillStyle = '#9eb1b7';
  ctx.font = '500 20px "DM Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(
    `${filtered.length} BOOKS  •  PAGE ${safePage + 1} / ${totalPages}`,
    BOOKS_W / 2,
    BOOKS_H - 52
  );

  if (safePage > 0) {
    ctx.fillStyle = '#1d546d';
    ctx.beginPath();
    ctx.roundRect(64, BOOKS_H - 86, 150, 48, 12);
    ctx.fill();
    ctx.fillStyle = '#f4efe8';
    ctx.font = '600 19px "DM Sans", sans-serif';
    ctx.fillText('← Prev', 139, BOOKS_H - 55);
    hitRegions.push({
      id: 'book-prev',
      x: 64,
      y: BOOKS_H - 86,
      w: 150,
      h: 48,
      action: { type: 'bookPrev' },
    });
  }

  if (safePage < totalPages - 1) {
    ctx.fillStyle = '#1d546d';
    ctx.beginPath();
    ctx.roundRect(BOOKS_W - 214, BOOKS_H - 86, 150, 48, 12);
    ctx.fill();
    ctx.fillStyle = '#f4efe8';
    ctx.font = '600 19px "DM Sans", sans-serif';
    ctx.fillText('Next →', BOOKS_W - 139, BOOKS_H - 55);
    hitRegions.push({
      id: 'book-next',
      x: BOOKS_W - 214,
      y: BOOKS_H - 86,
      w: 150,
      h: 48,
      action: { type: 'bookNext' },
    });
  }

  ctx.textAlign = 'left';
  return hitRegions;
};

