// Victorian Alchemist's Apothecary — Ultra-dense candlelit shelves, potions & UV varnish (3 variants).

import { fillGrad, drawGlow, drawBookshelfRow, drawUvForgeryMark } from '../art/GouachePainter.js';

export function createApothecaryPlate(variant) {
  const palettes = {
    candle: {
      roman: 'Plate II', title: "Alchemist's Candlelit Apothecary", tier: 'Apprentice',
      timeLimit: 95, wall: [[0, '#231915'], [0.5, '#36251d'], [1, '#1e1511']],
      glass: [[0, '#1e3a8a'], [0.6, '#6d28d9'], [1, '#f59e0b']],
    },
    eclipse: {
      roman: 'Plate VI', title: 'Eclipse Elixir Vault', tier: 'Curator',
      timeLimit: 90, wall: [[0, '#161b29'], [0.5, '#242c40'], [1, '#121622']],
      glass: [[0, '#0f172a'], [0.5, '#be123c'], [1, '#fbbf24']],
    },
    saffron: {
      roman: 'Plate X', title: 'Saffron & Mercury Dispensary', tier: 'Grandmaster',
      timeLimit: 85, wall: [[0, '#2e1d12'], [0.5, '#472c1a'], [1, '#26170e']],
      glass: [[0, '#065f46'], [0.5, '#0d9488'], [1, '#fde047']],
    },
  };
  const pal = palettes[variant];

  const differences = [
    { id: `apo-${variant}-rosette`, x: 300, y: 92, r: 24, kind: 'hue', label: 'Lancet stained-glass top jewel' },
    { id: `apo-${variant}-herbs`, x: 112, y: 76, r: 24, kind: 'count', label: 'Hanging dried lavender bundle count' },
    { id: `apo-${variant}-phial1`, x: 86, y: 174, r: 24, kind: 'hue', label: 'Left shelf emerald elixir flask tint' },
    { id: `apo-${variant}-phial2`, x: 514, y: 174, r: 24, kind: 'prop', label: 'Right shelf crystal skull stopper' },
    { id: `apo-${variant}-candle`, x: 462, y: 294, r: 24, kind: 'light', label: 'Brass sconce third wax taper flame' },
    { id: `apo-${variant}-scales`, x: 146, y: 376, r: 26, kind: 'pose', label: 'Brass apothecary balance tilt' },
    { id: `apo-${variant}-alembic`, x: 312, y: 368, r: 26, kind: 'hue', label: 'Bubbling glass alembic liquid hue' },
    { id: `apo-${variant}-mortar`, x: 486, y: 404, r: 24, kind: 'pose', label: 'Stone mortar pestle resting angle' },
    { id: `apo-${variant}-uv`, x: 256, y: 454, r: 28, kind: 'uv', uvOnly: true, label: 'UV invisible alchemical forgery sigil on grimoire' },
  ];

  return {
    id: `apothecary-${variant}`,
    roman: pal.roman,
    title: pal.title,
    tier: pal.tier,
    timeLimit: pal.timeLimit,
    differences,

    render(ctx, isAltered, timeSec, uvPass = false) {
      if (uvPass) {
        if (isAltered) {
          drawUvForgeryMark(ctx, 256, 454, 'sigil');
        }
        return;
      }

      fillGrad(ctx, 0, 0, 600, 410, pal.wall);

      // 1. Center Gothic Stained-Glass Lancet Window
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(234, 340);
      ctx.lineTo(234, 130);
      ctx.quadraticCurveTo(234, 48, 300, 32);
      ctx.quadraticCurveTo(366, 48, 366, 130);
      ctx.lineTo(366, 340);
      ctx.closePath();
      ctx.clip();
      fillGrad(ctx, 234, 32, 132, 308, pal.glass);

      // Lead diamond lattice
      ctx.strokeStyle = 'rgba(15, 20, 30, 0.65)';
      ctx.lineWidth = 2;
      for (let d = -200; d < 400; d += 26) {
        ctx.beginPath();
        ctx.moveTo(234, 32 + d);
        ctx.lineTo(366, 164 + d);
        ctx.moveTo(366, 32 + d);
        ctx.lineTo(234, 164 + d);
        ctx.stroke();
      }
      // Difference 1: Top circular jewel rosette hue at (300, 92)
      ctx.fillStyle = isAltered ? '#2dd4bf' : '#fbbf24';
      ctx.beginPath();
      ctx.arc(300, 92, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#141821';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = '#5c4028';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(234, 340);
      ctx.lineTo(234, 130);
      ctx.quadraticCurveTo(234, 48, 300, 32);
      ctx.quadraticCurveTo(366, 48, 366, 130);
      ctx.lineTo(366, 340);
      ctx.stroke();

      // 2. Hanging Dried Herb Bundles along timber rafter (Difference 2: 3 vs 4 bundles at 112, 76)
      ctx.fillStyle = '#4a2f1d';
      ctx.fillRect(0, 22, 600, 14);
      const bundles = isAltered ? [44, 84, 152] : [44, 84, 118, 152];
      for (const bx of bundles) {
        ctx.strokeStyle = '#d4b483';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(bx, 36);
        ctx.lineTo(bx, 58);
        ctx.stroke();
        ctx.fillStyle = bx === 118 ? '#8b5cf6' : '#3f7a56';
        ctx.beginPath();
        ctx.moveTo(bx, 56);
        ctx.lineTo(bx - 12, 92);
        ctx.lineTo(bx + 12, 92);
        ctx.closePath();
        ctx.fill();
      }

      // 3. Packed Potion Shelves (left & right cabinets)
      const drawPotionShelf = (sx, sy, sw, isRight) => {
        ctx.fillStyle = '#241710';
        ctx.fillRect(sx, sy, sw, 46);
        ctx.fillStyle = '#6f4528';
        ctx.fillRect(sx - 4, sy + 44, sw + 8, 6);
        const tints = ['#ef4444', '#10b981', '#3b82f6', '#f59e0b', '#a855f7', '#ec4899'];
        for (let i = 0; i < 6; i++) {
          const px = sx + 14 + i * 28;
          const isTargetLeft = !isRight && sy === 146 && i === 2;
          const isTargetRight = isRight && sy === 146 && i === 4;
          if (isTargetRight && isAltered) continue; // Difference 4: missing flask on right shelf
          const color = isTargetLeft && isAltered ? '#e11d48' : tints[(i + (isRight ? 2 : 0)) % tints.length];
          ctx.fillStyle = 'rgba(226, 232, 240, 0.25)';
          ctx.beginPath();
          ctx.arc(px, sy + 32, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px, sy + 34, 8, 0, Math.PI);
          ctx.fill();
          ctx.fillRect(px - 7, sy + 29, 14, 5);
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(px - 3, sy + 14, 6, 10);
          ctx.fillStyle = '#92400e';
          ctx.fillRect(px - 4, sy + 11, 8, 4);
        }
      };

      drawPotionShelf(22, 146, 184, false);
      drawPotionShelf(22, 212, 184, false);
      drawBookshelfRow(ctx, 22, 282, 184, 46, 5, -1, -1);

      drawPotionShelf(394, 146, 184, true);
      drawPotionShelf(394, 212, 184, true);
      drawBookshelfRow(ctx, 394, 282, 184, 46, 11, -1, -1);

      // 4. Three-Branch Brass Candelabra (Difference 5: middle flame lit vs out at 462, 294)
      ctx.save();
      ctx.translate(462, 336);
      ctx.fillStyle = '#c89b3c';
      ctx.fillRect(-24, -6, 48, 5);
      ctx.fillRect(-3, -6, 6, 36);
      for (const [cx, lit] of [[-20, true], [0, !isAltered], [20, true]]) {
        ctx.fillStyle = '#faf3e1';
        ctx.fillRect(cx - 4, -34, 8, 28);
        if (lit) {
          drawGlow(ctx, cx, -42, 24, 'rgba(253, 224, 71, 0.45)');
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.ellipse(cx, -41, 3.5, 7, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // 5. Heavy Oak Apothecary Countertop
      fillGrad(ctx, 0, 394, 600, 146, [[0, '#7c4d2d'], [0.18, '#5c361e'], [1, '#3b2112']]);
      ctx.fillStyle = '#9c663e';
      ctx.fillRect(0, 388, 600, 10);

      // Difference 6: Brass Balance Scales tilt angle at (146, 376)
      ctx.save();
      ctx.translate(146, 392);
      ctx.fillStyle = '#c89b3c';
      ctx.fillRect(-20, -4, 40, 6);
      ctx.fillRect(-3, -62, 6, 58);
      ctx.translate(0, -58);
      ctx.rotate(isAltered ? 0.2 : -0.16);
      ctx.strokeStyle = '#e6b84c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-42, 0);
      ctx.lineTo(42, 0);
      ctx.stroke();
      for (const side of [-38, 38]) {
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(side, 0);
        ctx.lineTo(side - 10, 26);
        ctx.moveTo(side, 0);
        ctx.lineTo(side + 10, 26);
        ctx.stroke();
        ctx.fillStyle = '#d4a23d';
        ctx.beginPath();
        ctx.arc(side, 26, 12, 0, Math.PI);
        ctx.fill();
      }
      ctx.restore();

      // Difference 7: Bubbling Glass Alembic Retort liquid hue at (312, 368)
      const liqColor = isAltered ? '#f43f5e' : '#2dd4bf';
      drawGlow(ctx, 312, 372, 46, isAltered ? 'rgba(244, 63, 94, 0.32)' : 'rgba(45, 212, 191, 0.35)');
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(312, 374, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = liqColor;
      ctx.beginPath();
      ctx.arc(312, 374, 21, 0.1, Math.PI - 0.1);
      ctx.fill();
      // Rising bubbles
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.arc(306, 368 - (timeSec * 8) % 10, 3, 0, Math.PI * 2);
      ctx.arc(318, 372 - ((timeSec * 8 + 5) % 10), 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Open Illuminated Grimoire on front desk (holds Difference 9 UV invisible varnish sigil at 256, 454!)
      ctx.save();
      ctx.translate(256, 458);
      ctx.fillStyle = '#5c241c';
      ctx.fillRect(-74, -36, 148, 72);
      ctx.fillStyle = '#f7eed7';
      ctx.fillRect(-68, -31, 64, 62);
      ctx.fillRect(4, -31, 64, 62);
      ctx.strokeStyle = 'rgba(92, 64, 40, 0.38)';
      ctx.lineWidth = 1.4;
      for (let ly = -22; ly <= 22; ly += 8) {
        ctx.beginPath();
        ctx.moveTo(-60, ly);
        ctx.lineTo(-12, ly);
        ctx.moveTo(12, ly);
        ctx.lineTo(60, ly);
        ctx.stroke();
      }
      ctx.restore();

      // Difference 8: Stone Mortar & Pestle resting angle at (486, 404)
      ctx.save();
      ctx.translate(486, 412);
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(isAltered ? -22 : 22, -28);
      ctx.stroke();
      ctx.fillStyle = '#78716c';
      ctx.beginPath();
      ctx.arc(0, -4, 22, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#a8a29e';
      ctx.fillRect(-22, -8, 44, 6);
      ctx.restore();
    },
  };
}
