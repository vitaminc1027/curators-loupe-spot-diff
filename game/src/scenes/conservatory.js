// Plate I: Sunlit Botanist's Conservatory (Apprentice · 7 differences · 90s)

import { fillGradientRect, drawSoftGlow, drawClockFace, drawFernLeaf } from './artHelpers.js';

export const conservatoryScene = {
  id: 'conservatory',
  roman: 'Plate I',
  title: "Sunlit Botanist's Conservatory",
  tier: 'Apprentice',
  timeLimit: 90,
  differences: [
    { id: 'c-skylight', x: 300, y: 74, r: 28, label: 'Stained-glass skylight jewel tint' },
    { id: 'c-clock', x: 112, y: 158, r: 28, label: 'Conservatory wall clock hands' },
    { id: 'c-butterfly', x: 486, y: 168, r: 28, label: 'Blue morpho specimen in frame' },
    { id: 'c-blossom', x: 246, y: 274, r: 28, label: 'Hibiscus bloom color on trellis' },
    { id: 'c-watering', x: 452, y: 344, r: 30, label: 'Brass watering can spout direction' },
    { id: 'c-cat-tail', x: 162, y: 428, r: 30, label: 'Sleeping cat tail curl & collar bell' },
    { id: 'c-tile', x: 332, y: 478, r: 28, label: 'Checkered mosaic floor medallion' },
  ],

  render(ctx, isAltered, timeSec) {
    // 1. Sunlit morning sky through glasshouse dome
    fillGradientRect(ctx, 0, 0, 600, 360, [
      [0, '#bfe6f5'],
      [0.45, '#e8f5dc'],
      [1, '#f8ecd0'],
    ]);

    // Soft sunbeams slanting across conservatory
    ctx.save();
    ctx.fillStyle = 'rgba(255, 248, 210, 0.24)';
    ctx.beginPath();
    ctx.moveTo(150, 0);
    ctx.lineTo(290, 0);
    ctx.lineTo(480, 420);
    ctx.lineTo(310, 420);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Distant garden cypresses outside glass
    const trees = [
      { x: 70, h: 155, w: 34, c: '#79a888' },
      { x: 135, h: 120, w: 28, c: '#8ab896' },
      { x: 470, h: 145, w: 36, c: '#77a486' },
      { x: 540, h: 165, w: 32, c: '#699779' },
    ];
    for (const t of trees) {
      ctx.fillStyle = t.c;
      ctx.beginPath();
      ctx.ellipse(t.x, 325 - t.h / 2, t.w, t.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Victorian wrought-iron glasshouse arches
    ctx.strokeStyle = '#36564b';
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      const cx = 100 + i * 200;
      ctx.beginPath();
      ctx.arc(cx, 200, 100, Math.PI, 0);
      ctx.lineTo(cx + 100, 360);
      ctx.moveTo(cx - 100, 200);
      ctx.lineTo(cx - 100, 360);
      ctx.stroke();
    }
    // Horizontal glazing bars
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(54, 86, 75, 0.55)';
    for (const y of [130, 200, 275]) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    }

    // Difference 1: Stained-glass skylight jewel rosette at top center
    ctx.save();
    ctx.translate(300, 74);
    ctx.fillStyle = '#36564b';
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.fill();
    const petalColors = isAltered
      ? ['#e11d48', '#fbbf24', '#e11d48', '#fbbf24', '#e11d48', '#fbbf24']
      : ['#0ea5e9', '#fbbf24', '#0ea5e9', '#fbbf24', '#0ea5e9', '#fbbf24'];
    for (let i = 0; i < 6; i++) {
      const a0 = (i * Math.PI) / 3;
      const a1 = a0 + Math.PI / 3;
      ctx.fillStyle = petalColors[i];
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 27, a0, a1);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Cream brick conservatory dado wall
    fillGradientRect(ctx, 0, 340, 600, 48, [
      [0, '#e8dcc3'],
      [1, '#d5c5a3'],
    ]);
    ctx.fillStyle = '#c4b18e';
    ctx.fillRect(0, 336, 600, 7);

    // 4. Perspective checkered stone tile floor
    fillGradientRect(ctx, 0, 388, 600, 152, [
      [0, '#d8c9ac'],
      [1, '#b8a483'],
    ]);
    for (let row = 0; row < 5; row++) {
      const y0 = 388 + row * 31;
      const h = 31;
      for (let col = 0; col < 10; col++) {
        if ((row + col) % 2 === 0) {
          ctx.fillStyle = 'rgba(65, 84, 72, 0.25)';
          ctx.fillRect(col * 60, y0, 60, h);
        }
      }
    }

    // Difference 7: Floor mosaic medallion at (332, 478)
    ctx.save();
    ctx.translate(332, 478);
    ctx.scale(1, 0.56);
    ctx.fillStyle = '#335247';
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f3e5c2';
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();
    if (!isAltered) {
      ctx.fillStyle = '#c9783e';
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(14, 0);
      ctx.lineTo(0, 18);
      ctx.lineTo(-14, 0);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#2d7a6e';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 5. Left wall brass clock (Difference 2: 10:10 vs 2:40)
    drawClockFace(
      ctx,
      112,
      158,
      26,
      isAltered ? 0.85 : -2.2,
      isAltered ? 2.4 : -0.52,
      '#b88934'
    );

    // 6. Right framed butterfly specimen board (Difference 3: missing/color shifted morpho)
    ctx.save();
    ctx.translate(486, 168);
    ctx.fillStyle = '#5c3c24';
    ctx.fillRect(-34, -40, 68, 80);
    ctx.fillStyle = '#f9f2e1';
    ctx.fillRect(-28, -34, 56, 68);
    // Top amber butterfly (always present)
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.ellipse(-8, -14, 10, 7, -0.35, 0, Math.PI * 2);
    ctx.ellipse(8, -14, 10, 7, 0.35, 0, Math.PI * 2);
    ctx.fill();
    // Bottom butterfly: bright cobalt blue in Original, absent in Forgery
    if (!isAltered) {
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.ellipse(-10, 13, 12, 8, -0.3, 0, Math.PI * 2);
      ctx.ellipse(10, 13, 12, 8, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-1.5, 5, 3, 16);
    } else {
      // Pin head only
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(0, 13, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 7. Hanging fern baskets from iron arch
    for (const bx of [190, 410]) {
      ctx.strokeStyle = '#36564b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx, 100);
      ctx.lineTo(bx, 165);
      ctx.stroke();

      const sway = Math.sin(timeSec * 1.4 + bx) * 0.03;
      drawFernLeaf(ctx, bx, 174, -2.6 + sway, 46, '#2d7a55');
      drawFernLeaf(ctx, bx, 174, -0.5 + sway, 46, '#398f64');
      drawFernLeaf(ctx, bx, 178, 0.4 + sway, 42, '#246646');
      drawFernLeaf(ctx, bx, 178, 2.7 + sway, 42, '#2d7a55');

      ctx.fillStyle = '#b4623a';
      ctx.beginPath();
      ctx.arc(bx, 178, 16, 0, Math.PI);
      ctx.fill();
    }

    // 8. Central botanical wooden workbench & lush potted plants
    ctx.fillStyle = 'rgba(30, 24, 18, 0.2)';
    ctx.beginPath();
    ctx.ellipse(315, 418, 195, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bench legs & top
    ctx.fillStyle = '#6f482b';
    ctx.fillRect(156, 368, 12, 50);
    ctx.fillRect(464, 368, 12, 50);
    fillGradientRect(ctx, 138, 354, 356, 16, [
      [0, '#a16b42'],
      [1, '#7c4e2d'],
    ]);

    // Tall palm / hibiscus trellis on left of bench
    drawFernLeaf(ctx, 246, 326, -1.9, 78, '#236e4b');
    drawFernLeaf(ctx, 246, 326, -1.2, 82, '#2f8a5e');
    drawFernLeaf(ctx, 246, 326, -0.6, 72, '#3a9b6c');
    drawFernLeaf(ctx, 246, 326, -2.4, 68, '#297952');

    // Difference 4: Hibiscus blossom color on trellis (246, 274)
    ctx.save();
    ctx.translate(246, 274);
    const bloomColor = isAltered ? '#facc15' : '#e11d48';
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      ctx.fillStyle = bloomColor;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * 11, Math.sin(a) * 11, 10, 7, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Terracotta pots on bench
    const pots = [
      { x: 246, w: 38, h: 34, c: '#c45d36' },
      { x: 332, w: 30, h: 28, c: '#2e7d7b' },
      { x: 388, w: 26, h: 24, c: '#c96f3b' },
    ];
    for (const p of pots) {
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.moveTo(p.x - p.w / 2, 354 - p.h);
      ctx.lineTo(p.x + p.w / 2, 354 - p.h);
      ctx.lineTo(p.x + p.w * 0.36, 354);
      ctx.lineTo(p.x - p.w * 0.36, 354);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fillRect(p.x - p.w / 2 - 2, 354 - p.h - 4, p.w + 4, 6);
    }

    // Succulent rosette in teal pot
    ctx.fillStyle = '#4ea67e';
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.ellipse(332 + Math.cos(a) * 8, 318 + Math.sin(a) * 5, 9, 5, a, 0, Math.PI * 2);
      ctx.fill();
    }

    // Difference 5: Brass watering can on right of bench (spout points left vs right)
    ctx.save();
    ctx.translate(452, 336);
    if (isAltered) ctx.scale(-1, 1);
    ctx.fillStyle = '#d4a23d';
    ctx.fillRect(-16, -12, 28, 28);
    ctx.fillStyle = '#f3d078';
    ctx.fillRect(-12, -10, 7, 24);
    // Spout pointing left
    ctx.strokeStyle = '#c4902c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-16, 4);
    ctx.lineTo(-32, -10);
    ctx.stroke();
    ctx.fillStyle = '#b47f20';
    ctx.beginPath();
    ctx.arc(-34, -12, 4.5, 0, Math.PI * 2);
    ctx.fill();
    // Curved handle on right
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(13, 2, 11, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.restore();

    // 9. Sleeping tortoiseshell cat on woven rug (Difference 6: tail curled left vs right + collar bell)
    ctx.save();
    ctx.translate(162, 444);
    // Woven oval mat
    ctx.fillStyle = '#8b5e3c';
    ctx.beginPath();
    ctx.ellipse(0, 6, 54, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d4b483';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 6, 44, 16, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Cat curled body
    ctx.fillStyle = '#47362b';
    ctx.beginPath();
    ctx.ellipse(0, -4, 30, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9833b';
    ctx.beginPath();
    ctx.ellipse(-8, -8, 12, 8, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Cat head & ears
    ctx.fillStyle = '#47362b';
    ctx.beginPath();
    ctx.arc(-22, -12, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-31, -20);
    ctx.lineTo(-28, -31);
    ctx.lineTo(-20, -23);
    ctx.moveTo(-16, -23);
    ctx.lineTo(-11, -31);
    ctx.lineTo(-10, -19);
    ctx.fill();

    // Collar + bell (gold bell present on original, missing on altered)
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(-18, -6, 10, 0.3, 1.4);
    ctx.stroke();
    if (!isAltered) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(-14, 3, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Tail curl direction
    ctx.strokeStyle = '#d9833b';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (!isAltered) {
      ctx.moveTo(26, -2);
      ctx.quadraticCurveTo(44, -18, 30, -28);
    } else {
      ctx.moveTo(26, -2);
      ctx.quadraticCurveTo(42, 14, 18, 14);
    }
    ctx.stroke();
    ctx.restore();

    drawSoftGlow(ctx, 300, 74, 80, 'rgba(255, 250, 210, 0.25)');
  },
};
