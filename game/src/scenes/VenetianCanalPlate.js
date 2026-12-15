// Venetian Canal & Lantern Bookshop — Ultra-dense architectural plate (3 era variants).

import {
  fillGrad, drawGlow, drawMasonry, drawTiledRoof,
  drawShutteredWindow, drawBookshelfRow, drawClockDial, drawUvForgeryMark,
} from '../art/GouachePainter.js';

export function createVenetianPlate(variant) {
  const palettes = {
    twilight: {
      roman: 'Plate I', title: 'Venetian Canal & Lantern Bookshop', tier: 'Apprentice',
      timeLimit: 95, sky: [[0, '#0d1832'], [0.5, '#1e325c'], [0.85, '#594266'], [1, '#b56e62']],
      water: [[0, '#142647'], [0.5, '#0f1f3c'], [1, '#091326']],
      leftWall: '#d7a87e', rightWall: '#c97b63', shutter: '#235347',
    },
    dawn: {
      roman: 'Plate V', title: 'Grand Canal Dawn Fog', tier: 'Curator',
      timeLimit: 90, sky: [[0, '#36557a'], [0.5, '#86a6bf'], [0.85, '#e8c4a4'], [1, '#f7ddb5']],
      water: [[0, '#3e6282'], [0.5, '#2b4764'], [1, '#1d3247']],
      leftWall: '#e2c49c', rightWall: '#d6997a', shutter: '#2a4a6a',
    },
    carnival: {
      roman: 'Plate IX', title: 'Carnival Dusk Rialto', tier: 'Grandmaster',
      timeLimit: 85, sky: [[0, '#1a1033'], [0.5, '#3b1d5e'], [0.85, '#7c2d6e'], [1, '#d97757']],
      water: [[0, '#221844'], [0.5, '#181133'], [1, '#0d091f']],
      leftWall: '#cfa082', rightWall: '#b8685c', shutter: '#3b2454',
    },
  };
  const pal = palettes[variant];

  const differences = [
    { id: `ven-${variant}-clock`, x: 472, y: 112, r: 24, kind: 'clock', label: 'Campanile bell-tower clock hands' },
    { id: `ven-${variant}-smoke`, x: 124, y: 66, r: 24, kind: 'pose', label: 'Chimney smoke curl direction' },
    { id: `ven-${variant}-shutter`, x: 74, y: 196, r: 24, kind: 'pose', label: 'Upper Venetian window shutter latch' },
    { id: `ven-${variant}-flower`, x: 158, y: 214, r: 24, kind: 'hue', label: 'Balcony geranium flower-box hue' },
    { id: `ven-${variant}-laundry`, x: 298, y: 186, r: 26, kind: 'count', label: 'Canal laundry line pennant count' },
    { id: `ven-${variant}-books`, x: 108, y: 318, r: 26, kind: 'prop', label: 'Bookshop window tilted folio & cat' },
    { id: `ven-${variant}-window`, x: 526, y: 244, r: 24, kind: 'light', label: 'Right palazzo canal window glow' },
    { id: `ven-${variant}-lantern`, x: 304, y: 416, r: 26, kind: 'hue', label: 'Gondola bow lantern glass tint' },
    { id: `ven-${variant}-reflect`, x: 526, y: 454, r: 26, kind: 'reflect', label: 'Water reflection missing window shimmer' },
    { id: `ven-${variant}-uv`, x: 334, y: 312, r: 26, kind: 'uv', uvOnly: true, label: 'UV varnish forged Doge crest on bridge' },
  ];

  return {
    id: `venetian-${variant}`,
    roman: pal.roman,
    title: pal.title,
    tier: pal.tier,
    timeLimit: pal.timeLimit,
    differences,

    render(ctx, isAltered, timeSec, uvPass = false) {
      if (uvPass) {
        // Only draw UV-reactive hidden varnish marks when inspected through the UV Blacklight Lens
        if (isAltered) {
          drawUvForgeryMark(ctx, 334, 312, 'crest');
        }
        return;
      }

      // 1. Atmospheric sky + distant Venetian skyline & dome
      fillGrad(ctx, 0, 0, 600, 350, pal.sky);
      for (let i = 0; i < 24; i++) {
        const sx = (i * 73 + 29) % 580 + 10;
        const sy = (i * 37 + 15) % 130 + 10;
        ctx.fillStyle = `rgba(255, 248, 224, ${0.4 + Math.sin(timeSec * 2 + i) * 0.25})`;
        ctx.fillRect(sx, sy, 1.8, 1.8);
      }

      // Distant Basilica dome silhouette in center fog
      ctx.fillStyle = 'rgba(26, 34, 62, 0.55)';
      ctx.beginPath();
      ctx.arc(305, 265, 42, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(250, 265, 110, 85);
      ctx.fillRect(302, 206, 6, 20);

      // 2. Right Campanile Bell Tower (with clock face: Difference 1)
      drawMasonry(ctx, 438, 62, 68, 288, '#c88966', 'rgba(60,30,20,0.2)', 16, 4);
      ctx.fillStyle = '#3c4b59';
      ctx.beginPath();
      ctx.moveTo(432, 62);
      ctx.lineTo(472, 16);
      ctx.lineTo(512, 62);
      ctx.closePath();
      ctx.fill();
      drawClockDial(ctx, 472, 112, 22, isAltered ? 1.15 : -2.1, isAltered ? -0.35 : 0.52, '#e6b84c');

      // 3. Left 3-Story Venetian Bookshop Palazzo
      drawMasonry(ctx, 0, 118, 214, 242, pal.leftWall, 'rgba(65,38,24,0.18)', 14, 8);
      drawTiledRoof(ctx, 0, 96, 220, 26, '#9c4a32', '#6e2f1e');
      // Brick chimney + Difference 2: Smoke curl direction at (124, 66)
      ctx.fillStyle = '#8b432e';
      ctx.fillRect(108, 72, 24, 26);
      ctx.fillStyle = '#6e2f1e';
      ctx.fillRect(104, 69, 32, 5);
      ctx.save();
      ctx.fillStyle = 'rgba(235, 232, 240, 0.52)';
      const dir = isAltered ? -1 : 1;
      for (let s = 0; s < 4; s++) {
        ctx.beginPath();
        ctx.arc(120 + dir * (6 + s * 10), 62 - s * 11, 7 + s * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Upper shuttered windows (Difference 3: left shutter closed vs open; Difference 4: flower box hue)
      drawShutteredWindow(ctx, 56, 158, 36, 46, true, pal.shutter, !isAltered, '#dc2626');
      drawShutteredWindow(ctx, 140, 158, 36, 46, true, pal.shutter, true, isAltered ? '#facc15' : '#e11d48');

      // Ground-floor glowing Lantern Bookshop storefront + packed shelves (Difference 6: book tilt & sill cat)
      ctx.fillStyle = '#2d1c14';
      ctx.fillRect(24, 248, 166, 102);
      // Striped shop awning
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#991b1b' : '#f5ebd6';
        ctx.fillRect(20 + i * 22, 240, 22, 14);
      }
      drawGlow(ctx, 108, 304, 72, 'rgba(253, 224, 141, 0.25)');
      drawBookshelfRow(ctx, 34, 264, 146, 28, 3, isAltered ? 4 : -1, -1);
      drawBookshelfRow(ctx, 34, 298, 146, 34, 9, -1, isAltered ? 6 : -1);
      // Small black cat sitting in bookshop window (present in Original, absent in Forgery)
      if (!isAltered) {
        ctx.fillStyle = '#141821';
        ctx.beginPath();
        ctx.ellipse(116, 326, 9, 7, 0, 0, Math.PI * 2);
        ctx.arc(116, 316, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#facc15';
        ctx.fillRect(113, 314, 2, 2);
        ctx.fillRect(117, 314, 2, 2);
      }

      // 4. Right Palazzo Facade (Difference 7: upper right window lit vs dark at 526, 244)
      drawMasonry(ctx, 396, 156, 204, 204, pal.rightWall, 'rgba(55,25,20,0.2)', 12, 7);
      drawTiledRoof(ctx, 390, 136, 210, 24, '#8f3f2b', '#63291b');
      drawShutteredWindow(ctx, 424, 198, 34, 46, true, pal.shutter, true, '#f59e0b');
      drawShutteredWindow(ctx, 508, 198, 34, 46, !isAltered, pal.shutter, true, '#f59e0b');
      drawShutteredWindow(ctx, 424, 276, 34, 48, true, pal.shutter, true, null);
      drawShutteredWindow(ctx, 508, 276, 34, 48, true, pal.shutter, true, null);

      // 5. Laundry & Festival Pennant Line across canal (Difference 5: 5 vs 4 hanging pennants at 298, 186)
      ctx.strokeStyle = 'rgba(24, 20, 28, 0.75)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(212, 168);
      ctx.quadraticCurveTo(304, 204, 398, 174);
      ctx.stroke();
      const flags = isAltered ? 4 : 5;
      const flagColors = ['#e11d48', '#facc15', '#2dd4bf', '#f97316', '#e11d48'];
      for (let i = 0; i < flags; i++) {
        const t = (i + 1) / (flags + 1);
        const fx = 212 + (398 - 212) * t;
        const fy = 171 + Math.sin(t * Math.PI) * 20;
        ctx.fillStyle = flagColors[i % flagColors.length];
        ctx.beginPath();
        ctx.moveTo(fx - 7, fy);
        ctx.lineTo(fx + 7, fy);
        ctx.lineTo(fx, fy + 16);
        ctx.closePath();
        ctx.fill();
      }

      // 6. Arched Stone Canal Bridge (center)
      ctx.fillStyle = '#c8baa0';
      ctx.beginPath();
      ctx.moveTo(192, 360);
      ctx.lineTo(192, 294);
      ctx.quadraticCurveTo(304, 268, 416, 294);
      ctx.lineTo(416, 360);
      ctx.lineTo(372, 360);
      ctx.arc(304, 360, 68, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#7c6e58';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Stone bridge balustrade posts
      for (let bx = 204; bx <= 404; bx += 14) {
        const curveY = 286 - Math.sin(((bx - 192) / 224) * Math.PI) * 14;
        ctx.fillStyle = '#e5dac6';
        ctx.fillRect(bx, curveY, 5, 16);
      }

      // 7. Canal Water & Shimmering Reflections
      fillGrad(ctx, 0, 356, 600, 184, pal.water);
      for (let i = 0; i < 28; i++) {
        const ry = 366 + i * 6;
        const rx = ((i * 97) % 520) + 20 + Math.sin(timeSec * 1.4 + i) * 3;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(253, 224, 130, 0.14)' : 'rgba(147, 197, 253, 0.1)';
        ctx.fillRect(rx, ry, 24 + (i % 4) * 12, 2);
      }

      // Difference 9: Golden reflection column under right palazzo window at (526, 454)
      if (!isAltered) {
        for (let r = 0; r < 6; r++) {
          ctx.fillStyle = `rgba(253, 224, 130, ${0.34 - r * 0.04})`;
          ctx.fillRect(508 + Math.sin(r * 1.7) * 4, 424 + r * 11, 34 - r * 3, 4);
        }
      }

      // Striped Venetian mooring poles (pali da casada)
      for (const px of [44, 182, 434, 564]) {
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(px - 6, 352, 12, 108);
        ctx.fillStyle = '#f8f3e8';
        for (let sy = 360; sy < 448; sy += 18) {
          ctx.fillRect(px - 6, sy, 12, 7);
        }
        ctx.fillStyle = '#e6b84c';
        ctx.beginPath();
        ctx.arc(px, 350, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // 8. Foreground Venetian Gondola & Glowing Bow Lantern (Difference 8: amber vs emerald lantern at 304, 416)
      ctx.save();
      ctx.translate(292, 444);
      ctx.fillStyle = '#141821';
      ctx.beginPath();
      ctx.moveTo(-112, -24);
      ctx.quadraticCurveTo(-88, 18, 0, 18);
      ctx.quadraticCurveTo(88, 18, 114, -22);
      ctx.quadraticCurveTo(70, 0, 0, 2);
      ctx.quadraticCurveTo(-70, 0, -112, -24);
      ctx.closePath();
      ctx.fill();
      // Crimson velvet passenger seats
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-34, -12, 44, 14);
      ctx.fillStyle = '#e6b84c';
      ctx.fillRect(-36, -14, 48, 3);
      // Gondola ferro bow ornament
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(108, -42, 4, 24);
      ctx.fillRect(102, -38, 10, 3);
      ctx.fillRect(102, -32, 10, 3);
      ctx.restore();

      // Glowing bow lantern
      const lColor = isAltered ? '#2dd4bf' : '#fbbf24';
      drawGlow(ctx, 304, 416, 36, isAltered ? 'rgba(45, 212, 191, 0.45)' : 'rgba(251, 191, 36, 0.48)');
      ctx.fillStyle = '#2b2430';
      ctx.fillRect(302, 422, 4, 20);
      ctx.fillStyle = lColor;
      ctx.beginPath();
      ctx.ellipse(304, 414, 9, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1e1b24';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    },
  };
}
