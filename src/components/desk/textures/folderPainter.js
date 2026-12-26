import { drawCoverImage, drawWrappedText } from '../canvasHitTest';

export const SHEET_W = 1024;
export const SHEET_H = 1280;

const drawPaperLines = (ctx, startY = 120, gap = 46, color = 'rgba(29,84,109,0.12)') => {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (let y = startY; y < SHEET_H - 60; y += gap) {
    ctx.beginPath();
    ctx.moveTo(64, y);
    ctx.lineTo(SHEET_W - 64, y);
    ctx.stroke();
  }
};

export const paintPersonalFileSheet = ({ ctx, profileImg }) => {
  const hitRegions = [];
  ctx.fillStyle = '#f4ede2';
  ctx.fillRect(0, 0, SHEET_W, SHEET_H);
  drawPaperLines(ctx);

  // Subtle left margin rule
  ctx.strokeStyle = 'rgba(180, 96, 82, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(118, 0);
  ctx.lineTo(118, SHEET_H);
  ctx.stroke();

  ctx.fillStyle = '#4a6269';
  ctx.font = '600 22px "DM Mono", monospace';
  ctx.fillText('PERSONAL FILE  •  INDONESIA', 72, 92);

  ctx.fillStyle = '#172529';
  ctx.font = '400 108px "Instrument Serif", Georgia, serif';
  ctx.fillText("Hi, I'm Axel.", 72, 224);

  // Polaroid top-right
  ctx.save();
  ctx.translate(762, 430);
  ctx.rotate(0.055);
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  ctx.fillRect(-170, -206, 356, 444);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-176, -212, 356, 444);
  drawCoverImage(ctx, profileImg, -154, -190, 312, 340, 2);
  ctx.fillStyle = '#2a393e';
  ctx.font = '600 34px "Caveat", cursive';
  ctx.textAlign = 'center';
  ctx.fillText('Axel • Dev & Writer', 2, 200);
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#223136';
  ctx.font = '500 28px "DM Sans", sans-serif';
  let y = drawWrappedText(
    ctx,
    'Information Systems graduate from ITENAS (GPA 3.78), currently working as IT Application Support at PT Praweda Sarana Informatika.',
    72,
    308,
    470,
    40,
    5
  );

  ctx.fillStyle = '#334449';
  ctx.font = '400 26px "DM Sans", sans-serif';
  y = drawWrappedText(
    ctx,
    'To me, lines of code and lines of poetry are not so different: both require structure, rhythm, and a touch of soul.',
    72,
    y + 26,
    470,
    39,
    4
  );

  ctx.fillStyle = '#334449';
  ctx.font = '400 26px "DM Sans", sans-serif';
  drawWrappedText(
    ctx,
    'By day I support systems and build software. By night I write essays, poetry, and stories on Medium under @Parnassuxx.',
    72,
    Math.max(y + 30, 690),
    870,
    38,
    3
  );

  // Education compact block
  ctx.fillStyle = 'rgba(29, 84, 109, 0.09)';
  ctx.beginPath();
  ctx.roundRect(72, 792, 876, 122, 16);
  ctx.fill();
  ctx.fillStyle = '#1d546d';
  ctx.font = '600 18px "DM Mono", monospace';
  ctx.fillText('EDUCATION  •  SEP 2022 - SEP 2026', 98, 830);
  ctx.fillStyle = '#172529';
  ctx.font = '700 27px "DM Sans", sans-serif';
  ctx.fillText('Institut Teknologi Nasional (ITENAS)', 98, 868);
  ctx.fillStyle = '#36484e';
  ctx.font = '500 23px "DM Sans", sans-serif';
  ctx.fillText("Bachelor's Degree, Information Systems  •  GPA 3.78", 98, 898);

  // Action buttons
  ctx.fillStyle = '#1d546d';
  ctx.beginPath();
  ctx.roundRect(72, 956, 300, 76, 16);
  ctx.fill();
  ctx.fillStyle = '#f4efe8';
  ctx.font = '600 26px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Download CV (PDF)', 222, 1003);
  hitRegions.push({
    id: 'dossier-cv',
    x: 72,
    y: 956,
    w: 300,
    h: 76,
    action: { type: 'download', url: '/assets/cv.pdf', filename: 'Axel_CV.pdf' },
  });

  ctx.fillStyle = '#e5dccb';
  ctx.strokeStyle = '#1d546d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(398, 956, 290, 76, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1d546d';
  ctx.fillText('Pick up my phone →', 543, 1003);
  hitRegions.push({
    id: 'dossier-phone',
    x: 398,
    y: 956,
    w: 290,
    h: 76,
    action: { type: 'openView', view: 'phone' },
  });

  ctx.textAlign = 'left';
  ctx.fillStyle = '#5f7378';
  ctx.font = '600 30px "Caveat", cursive';
  ctx.fillText('Scroll to spread the papers  •  Click any sheet to focus', 72, 1148);

  return hitRegions;
};

export const paintExperienceSheet = ({ ctx, entries, title, bgColor, tabAccent }) => {
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, SHEET_W, SHEET_H);

  // Subtle paper border
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, SHEET_W - 52, SHEET_H - 52);

  ctx.fillStyle = tabAccent;
  ctx.font = '600 22px "DM Mono", monospace';
  ctx.fillText('DOSSIER RECORD', 72, 92);

  ctx.fillStyle = '#172529';
  ctx.font = '400 76px "Instrument Serif", Georgia, serif';
  ctx.fillText(title, 72, 178);

  let y = 248;
  entries.slice(0, 5).forEach((item) => {
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.roundRect(68, y - 34, SHEET_W - 136, 178, 16);
    ctx.fill();

    ctx.fillStyle = tabAccent;
    ctx.font = '600 20px "DM Mono", monospace';
    ctx.fillText(item.year, 96, y + 4);

    ctx.fillStyle = '#172529';
    ctx.font = '700 29px "DM Sans", sans-serif';
    ctx.fillText(item.role, 96, y + 42);

    ctx.fillStyle = '#3d5157';
    ctx.font = '500 23px "DM Sans", sans-serif';
    ctx.fillText(item.company, 96, y + 76);

    ctx.fillStyle = '#2d3d42';
    ctx.font = '400 21px "DM Sans", sans-serif';
    const summary =
      Array.isArray(item.highlights) && item.highlights.length > 0
        ? item.highlights[0]
        : item.desc;
    drawWrappedText(ctx, summary, 96, y + 110, SHEET_W - 192, 28, 2);

    y += 198;
  });

  return [];
};

export const paintInspirationsSheet = ({ ctx, shaunImg, chopinImg }) => {
  ctx.fillStyle = '#e7eae6';
  ctx.fillRect(0, 0, SHEET_W, SHEET_H);

  ctx.fillStyle = '#1d546d';
  ctx.font = '600 22px "DM Mono", monospace';
  ctx.fillText('PERSONAL NOTES', 72, 92);

  ctx.fillStyle = '#172529';
  ctx.font = '400 84px "Instrument Serif", Georgia, serif';
  ctx.fillText('Inspirations', 72, 182);

  const cards = [
    {
      img: shaunImg,
      name: 'Dr. Shaun Murphy',
      role: 'The Good Doctor',
      note: 'His dedication to solving hard problems despite every obstacle reminds me to stay curious and persistent.',
      y: 254,
    },
    {
      img: chopinImg,
      name: 'Frédéric Chopin',
      role: 'Composer',
      note: 'Simplicity is the final achievement. True craft resonates when technique serves honest emotion.',
      y: 740,
    },
  ];

  cards.forEach((c) => {
    ctx.fillStyle = '#faf8f4';
    ctx.beginPath();
    ctx.roundRect(72, c.y, SHEET_W - 144, 412, 20);
    ctx.fill();
    drawCoverImage(ctx, c.img, 102, c.y + 34, 286, 344, 14);

    ctx.fillStyle = '#172529';
    ctx.font = '400 56px "Instrument Serif", Georgia, serif';
    ctx.fillText(c.name, 424, c.y + 110);

    ctx.fillStyle = '#1d546d';
    ctx.font = '600 22px "DM Mono", monospace';
    ctx.fillText(c.role.toUpperCase(), 424, c.y + 154);

    ctx.fillStyle = '#334348';
    ctx.font = '400 28px "DM Sans", sans-serif';
    drawWrappedText(ctx, c.note, 424, c.y + 216, 470, 42, 4);
  });

  return [];
};

