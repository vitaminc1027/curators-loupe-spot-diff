// Plate IV: Grand Orient Express Dining Car (Master · 10 differences · 105s)

import { fillGradientRect, drawSoftGlow, drawFivePointStar } from './artHelpers.js';

export const orientExpressScene = {
  id: 'orient-express',
  roman: 'Plate IV',
  title: 'Orient Express Dining Car',
  tier: 'Master',
  timeLimit: 105,
  differences: [
    { id: 'o-luggage', x: 112, y: 84, r: 26, label: 'Overhead rack leather valise' },
    { id: 'o-sconce', x: 300, y: 122, r: 26, label: 'Art-Deco center wall sconce glow' },
    { id: 'o-viaduct', x: 468, y: 178, r: 28, label: 'Twilight mountain viaduct moon' },
    { id: 'o-curtain-tie', x: 222, y: 212, r: 26, label: 'Velvet drapery gold tassel' },
    { id: 'o-left-lamp', x: 122, y: 298, r: 26, label: 'Left table brass lampshade color' },
    { id: 'o-cloche', x: 454, y: 344, r: 28, label: 'Silver serving cloche handle' },
    { id: 'o-goblet', x: 176, y: 356, r: 24, label: 'Crystal wine goblet fill level' },
    { id: 'o-menu-card', x: 392, y: 368, r: 24, label: 'Printed menu stand on right table' },
    { id: 'o-carpet-star', x: 300, y: 458, r: 28, label: 'Aisle runner Art-Deco emblem' },
    { id: 'o-chair-piping', x: 544, y: 424, r: 26, label: 'Velvet booth button tufting' },
  ],

  render(ctx, isAltered, timeSec) {
    // 1. Rich mahogany carriage ceiling & paneled walls
    fillGradientRect(ctx, 0, 0, 600, 540, [
      [0, '#2c1814'],
      [0.45, '#46251d'],
      [0.72, '#341c17'],
      [1, '#1f1210'],
    ]);

    // Art-Deco gilded ceiling trim
    ctx.strokeStyle = '#d4a23d';
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 564, 504);

    // 2. Overhead brass luggage racks
    ctx.strokeStyle = '#c89b3c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(32, 102);
    ctx.lineTo(246, 102);
    ctx.moveTo(354, 102);
    ctx.lineTo(568, 102);
    ctx.stroke();

    // Difference 1: Leather valise on left luggage rack
    ctx.fillStyle = '#7c3f24';
    ctx.beginPath();
    ctx.roundRect(156, 62, 68, 38, 6);
    ctx.fill();
    ctx.strokeStyle = '#d4a23d';
    ctx.lineWidth = 2;
    ctx.strokeRect(166, 62, 10, 38);
    ctx.strokeRect(204, 62, 10, 38);

    if (!isAltered) {
      ctx.fillStyle = '#1e3a5f';
      ctx.beginPath();
      ctx.roundRect(78, 68, 62, 32, 5);
      ctx.fill();
      ctx.fillStyle = '#e6b84c';
      ctx.fillRect(102, 62, 14, 6);
    }

    // 3. Twin Panoramic Twilight Windows
    const drawCarWindow = (wx, wy, ww, wh, showMoon) => {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(wx, wy, ww, wh, [18, 18, 4, 4]);
      ctx.clip();

      fillGradientRect(ctx, wx, wy, ww, wh, [
        [0, '#172554'],
        [0.55, '#4c1d95'],
        [1, '#be185d'],
      ]);

      // Passing twilight mountain silhouettes
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath();
      ctx.moveTo(wx, wy + wh);
      ctx.lineTo(wx + ww * 0.28, wy + wh * 0.45);
      ctx.lineTo(wx + ww * 0.56, wy + wh * 0.72);
      ctx.lineTo(wx + ww * 0.85, wy + wh * 0.38);
      ctx.lineTo(wx + ww, wy + wh * 0.65);
      ctx.lineTo(wx + ww, wy + wh);
      ctx.closePath();
      ctx.fill();

      // Difference 3: Full silver moon over right viaduct window
      if (showMoon && !isAltered) {
        drawSoftGlow(ctx, wx + ww * 0.55, wy + 44, 28, 'rgba(254, 249, 195, 0.5)');
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.arc(wx + ww * 0.55, wy + 44, 12, 0, Math.PI * 2);
        ctx.fill();
      }

      // Passing star streaks
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillRect(wx + 24, wy + 26, 2.5, 2.5);
      ctx.fillRect(wx + 122, wy + 34, 2.5, 2.5);
      ctx.restore();

      ctx.strokeStyle = '#d4a23d';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(wx, wy, ww, wh, [18, 18, 4, 4]);
      ctx.stroke();
    };

    drawCarWindow(48, 132, 188, 152, false);
    drawCarWindow(364, 132, 188, 152, true);

    // Crimson velvet side draperies
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(42, 132, 22, 154);
    ctx.fillRect(218, 132, 22, 154);
    ctx.fillRect(358, 132, 22, 154);
    ctx.fillRect(534, 132, 22, 154);

    // Difference 4: Gold drapery tieback tassel on left-inner curtain at (222, 212)
    if (!isAltered) {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(216, 206, 26, 6);
      ctx.beginPath();
      ctx.arc(224, 218, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Center Mahogany Pillar & Art-Deco Wall Sconce (Difference 2: warm lit vs dark at 300, 122)
    ctx.fillStyle = '#5c3125';
    ctx.fillRect(266, 86, 68, 254);
    ctx.strokeStyle = '#d4a23d';
    ctx.lineWidth = 2;
    ctx.strokeRect(274, 96, 52, 234);

    if (!isAltered) {
      drawSoftGlow(ctx, 300, 122, 48, 'rgba(253, 224, 71, 0.42)');
    }
    ctx.fillStyle = isAltered ? '#475569' : '#fef08a';
    ctx.beginPath();
    ctx.moveTo(286, 134);
    ctx.lineTo(294, 108);
    ctx.lineTo(306, 108);
    ctx.lineTo(314, 134);
    ctx.closePath();
    ctx.fill();

    // Framed gold route map below sconce
    ctx.fillStyle = '#f3e7d0';
    ctx.fillRect(280, 168, 40, 56);
    ctx.strokeStyle = '#b91c1c';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(286, 212);
    ctx.quadraticCurveTo(300, 192, 314, 178);
    ctx.stroke();

    // 5. Perspective Carpeted Center Aisle (Difference 9: gold Art-Deco star emblem at 300, 458)
    ctx.fillStyle = '#6b1d2f';
    ctx.beginPath();
    ctx.moveTo(256, 340);
    ctx.lineTo(344, 340);
    ctx.lineTo(382, 540);
    ctx.lineTo(218, 540);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#d4a23d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(266, 340);
    ctx.lineTo(234, 540);
    ctx.moveTo(334, 340);
    ctx.lineTo(366, 540);
    ctx.stroke();

    if (!isAltered) {
      drawFivePointStar(ctx, 300, 458, 22, 9, '#e6b84c');
    } else {
      ctx.strokeStyle = '#e6b84c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(300, 458, 17, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 6. Left & Right Dining Tables with Crisp White Linen
    const drawTable = (tx, tw) => {
      ctx.fillStyle = '#f8f3e8';
      ctx.beginPath();
      ctx.roundRect(tx, 342, tw, 138, 10);
      ctx.fill();
      ctx.fillStyle = '#e2d8c5';
      ctx.fillRect(tx, 386, tw, 94);
    };
    drawTable(54, 184);
    drawTable(362, 184);

    // Difference 5: Left Brass Table Lamp shade (warm cream vs ruby red at 122, 298)
    const drawTableLamp = (lx, ly, shadeColor) => {
      drawSoftGlow(ctx, lx, ly + 8, 56, 'rgba(253, 224, 141, 0.34)');
      ctx.fillStyle = '#c89b3c';
      ctx.fillRect(lx - 14, ly + 46, 28, 6);
      ctx.fillRect(lx - 3, ly + 10, 6, 36);
      ctx.fillStyle = shadeColor;
      ctx.beginPath();
      ctx.moveTo(lx - 22, ly + 14);
      ctx.lineTo(lx - 14, ly - 14);
      ctx.lineTo(lx + 14, ly - 14);
      ctx.lineTo(lx + 22, ly + 14);
      ctx.closePath();
      ctx.fill();
    };
    drawTableLamp(122, 298, isAltered ? '#be123c' : '#fde68a');
    drawTableLamp(478, 298, '#fde68a');

    // Difference 7: Wine goblet on left table (filled with ruby wine vs empty crystal at 176, 356)
    ctx.save();
    ctx.translate(176, 356);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 18);
    ctx.moveTo(-8, 18);
    ctx.lineTo(8, 18);
    ctx.stroke();
    ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
    ctx.beginPath();
    ctx.arc(0, -8, 10, 0, Math.PI);
    ctx.fill();
    if (!isAltered) {
      ctx.fillStyle = '#9f1239';
      ctx.beginPath();
      ctx.arc(0, -6, 8, 0.15, Math.PI - 0.15);
      ctx.fill();
    }
    ctx.restore();

    // Difference 6: Silver serving cloche dome on right table (gold top finial vs flat at 454, 344)
    ctx.save();
    ctx.translate(454, 364);
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.ellipse(0, 4, 32, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(0, 2, 24, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(-8, -10, 6, 3, -0.5, 0, Math.PI * 2);
    ctx.fill();
    if (!isAltered) {
      ctx.fillStyle = '#e6b84c';
      ctx.beginPath();
      ctx.arc(0, -25, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Difference 8: Standing menu card on right table at (392, 368)
    if (!isAltered) {
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(380, 346, 24, 32);
      ctx.strokeStyle = '#e6b84c';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(383, 349, 18, 26);
    }

    // Foreground velvet booth armchairs (left & right corners)
    const drawBooth = (bx, isRight) => {
      ctx.fillStyle = '#1e3a5f';
      ctx.beginPath();
      ctx.roundRect(bx, 386, 62, 138, 14);
      ctx.fill();
      ctx.strokeStyle = '#d4a23d';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Difference 10: Gold velvet button tufting on right booth at (544, 424)
      if (!isRight || !isAltered) {
        ctx.fillStyle = '#e6b84c';
        for (const dy of [414, 444, 474]) {
          ctx.beginPath();
          ctx.arc(bx + 31, dy, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    drawBooth(6, false);
    drawBooth(532, true);

    // Subtle flicker of dining car lamp warmth
    const flicker = 0.04 + Math.sin(timeSec * 3) * 0.015;
    ctx.fillStyle = `rgba(253, 224, 141, ${flicker})`;
    ctx.fillRect(0, 0, 600, 540);
  },
};
