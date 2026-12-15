// Celestial Observatory & Planetary Orrery — Ultra-dense dome & cosmos (3 variants).

import { fillGrad, drawGlow, drawStar, drawBookshelfRow, drawUvForgeryMark } from '../art/GouachePainter.js';

export function createCelestialPlate(variant) {
  const palettes = {
    saturn: {
      roman: 'Plate IV', title: 'Celestial Observatory & Orrery', tier: 'Apprentice',
      timeLimit: 95, sky: [[0, '#050914'], [0.55, '#13244b'], [1, '#2a3868']],
      dome: [[0, '#0b1021'], [0.55, '#18223d'], [1, '#101524']],
    },
    comet: {
      roman: 'Plate VIII', title: 'Comet Perihelion Dome', tier: 'Curator',
      timeLimit: 90, sky: [[0, '#0c061c'], [0.55, '#2e1065'], [1, '#4c1d95']],
      dome: [[0, '#140f24'], [0.55, '#241a3d'], [1, '#120e1f']],
    },
    eclipse: {
      roman: 'Plate XII', title: 'Eclipse Zenith Sanctum', tier: 'Grandmaster',
      timeLimit: 85, sky: [[0, '#090d16'], [0.55, '#1e1b4b'], [1, '#881337']],
      dome: [[0, '#12131f'], [0.55, '#222136'], [1, '#141320']],
    },
  };
  const pal = palettes[variant];

  const differences = [
    { id: `cel-${variant}-comet`, x: 256, y: 78, r: 24, kind: 'prop', label: 'Streaking silver comet in dome slit' },
    { id: `cel-${variant}-saturn`, x: 344, y: 124, r: 26, kind: 'pose', label: 'Ringed Saturn axial tilt angle' },
    { id: `cel-${variant}-star`, x: 148, y: 122, r: 24, kind: 'count', label: 'Dome mural constellation fifth star' },
    { id: `cel-${variant}-astro`, x: 492, y: 174, r: 26, kind: 'pose', label: 'Mounted wall brass astrolabe needle' },
    { id: `cel-${variant}-finder`, x: 244, y: 204, r: 24, kind: 'prop', label: 'Refractor telescope brass finder scope' },
    { id: `cel-${variant}-finial`, x: 96, y: 274, r: 24, kind: 'prop', label: 'Mezzanine railing gold sphere finial' },
    { id: `cel-${variant}-sun`, x: 382, y: 334, r: 24, kind: 'hue', label: 'Orrery central solar orb hue' },
    { id: `cel-${variant}-lantern`, x: 522, y: 392, r: 24, kind: 'light', label: 'Astronomer desk candle lantern glow' },
    { id: `cel-${variant}-uv`, x: 294, y: 484, r: 28, kind: 'uv', uvOnly: true, label: 'UV invisible star-chart cipher on floor rose' },
  ];

  return {
    id: `celestial-${variant}`,
    roman: pal.roman,
    title: pal.title,
    tier: pal.tier,
    timeLimit: pal.timeLimit,
    differences,

    render(ctx, isAltered, timeSec, uvPass = false) {
      if (uvPass) {
        if (isAltered) drawUvForgeryMark(ctx, 294, 484, 'sigil');
        return;
      }

      fillGrad(ctx, 0, 0, 600, 540, pal.dome);

      // Dome ribs
      ctx.strokeStyle = 'rgba(230, 184, 76, 0.14)';
      ctx.lineWidth = 2;
      for (const rx of [90, 180, 420, 510]) {
        ctx.beginPath();
        ctx.moveTo(rx, 268);
        ctx.quadraticCurveTo(300, 18, rx, 0);
        ctx.stroke();
      }

      // 1. Open Dome Cosmos Slit
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(196, 268);
      ctx.quadraticCurveTo(212, 34, 312, 16);
      ctx.quadraticCurveTo(404, 40, 412, 268);
      ctx.closePath();
      ctx.clip();
      fillGrad(ctx, 190, 12, 230, 260, pal.sky);

      for (let i = 0; i < 22; i++) {
        const sx = 206 + ((i * 37) % 192);
        const sy = 28 + ((i * 53) % 210);
        ctx.fillStyle = `rgba(255,255,255,${0.55 + Math.sin(timeSec * 2 + i) * 0.3})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Difference 1: Comet at (256, 78)
      if (!isAltered) {
        const grad = ctx.createLinearGradient(232, 66, 276, 88);
        grad.addColorStop(0, 'rgba(186, 230, 253, 0)');
        grad.addColorStop(1, 'rgba(224, 242, 254, 0.95)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(228, 66);
        ctx.lineTo(272, 86);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(272, 86, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Difference 2: Ringed Saturn tilt at (344, 124)
      ctx.save();
      ctx.translate(344, 124);
      ctx.rotate(isAltered ? 0.55 : -0.42);
      ctx.fillStyle = '#e9c46a';
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f4e2b8';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 26, 7, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.restore();

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(196, 268);
      ctx.quadraticCurveTo(212, 34, 312, 16);
      ctx.quadraticCurveTo(404, 40, 412, 268);
      ctx.stroke();

      // 2. Mural Constellation (Difference 3: 4th star at 148, 122)
      const cPts = [[64, 118], [96, 94], [122, 134], [148, 122]];
      ctx.strokeStyle = 'rgba(230, 184, 76, 0.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cPts[0][0], cPts[0][1]);
      for (let i = 1; i < (isAltered ? 3 : 4); i++) ctx.lineTo(cPts[i][0], cPts[i][1]);
      ctx.stroke();
      for (let i = 0; i < (isAltered ? 3 : 4); i++) {
        drawStar(ctx, cPts[i][0], cPts[i][1], 7, 3, '#e6b84c');
      }

      // 3. Wall Astrolabe (Difference 4: needle angle at 492, 174)
      ctx.save();
      ctx.translate(492, 174);
      ctx.strokeStyle = '#c89b3c';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 21, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(isAltered ? -0.9 : 0.75);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.lineTo(26, 0);
      ctx.stroke();
      ctx.restore();

      // 4. Mezzanine Balcony & Railing (Difference 6: brass finial at 96, 274)
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 266, 600, 16);
      ctx.strokeStyle = '#b4832c';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, 294);
      ctx.lineTo(600, 294);
      ctx.stroke();
      for (let x = 24; x < 600; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x, 266);
        ctx.lineTo(x, 294);
        ctx.stroke();
      }
      if (!isAltered) {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(96, 264, 7.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Giant Brass Refractor Telescope (Difference 5: finder scope at 244, 204)
      ctx.save();
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(226, 444);
      ctx.lineTo(268, 286);
      ctx.lineTo(294, 286);
      ctx.lineTo(334, 444);
      ctx.closePath();
      ctx.fill();
      ctx.translate(274, 224);
      ctx.rotate(-0.62);
      fillGrad(ctx, -110, -18, 220, 36, [[0, '#f3d078'], [0.5, '#c89b3c'], [1, '#7c5818']]);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(108, -16, 7, 32);
      if (!isAltered) {
        ctx.fillStyle = '#e6b84c';
        ctx.fillRect(-34, -30, 82, 8);
        ctx.fillRect(-14, -22, 6, 8);
        ctx.fillRect(28, -22, 6, 8);
      }
      ctx.restore();

      // 6. Stone Floor & Compass Rose (holds UV cipher at 294, 484!)
      fillGrad(ctx, 0, 424, 600, 116, [[0, '#1e2538'], [1, '#111622']]);
      ctx.save();
      ctx.translate(294, 484);
      ctx.scale(1, 0.42);
      ctx.strokeStyle = 'rgba(230, 184, 76, 0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#e6b84c';
      ctx.beginPath();
      ctx.moveTo(0, -44);
      ctx.lineTo(13, 0);
      ctx.lineTo(0, 44);
      ctx.lineTo(-13, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 7. Right Oak Orrery Table & Lantern
      ctx.fillStyle = '#4a2e1d';
      ctx.fillRect(334, 412, 242, 18);
      ctx.fillRect(352, 430, 14, 78);
      ctx.fillRect(544, 430, 14, 78);

      ctx.save();
      ctx.translate(396, 362);
      ctx.fillStyle = '#b4832c';
      ctx.fillRect(-26, 42, 52, 8);
      ctx.fillRect(-5, 0, 10, 44);
      ctx.strokeStyle = '#d4a23d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -14, 58, 16, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -14, 34, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Difference 7: Central Sun orb hue at (382, 334)
      drawGlow(ctx, -12, -26, 32, isAltered ? 'rgba(56, 189, 248, 0.45)' : 'rgba(253, 224, 71, 0.55)');
      ctx.fillStyle = isAltered ? '#38bdf8' : '#facc15';
      ctx.beginPath();
      ctx.arc(-12, -26, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(-46, -12, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(38, -16, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Difference 8: Desk Lantern lit vs dark at (522, 392)
      ctx.save();
      ctx.translate(522, 392);
      if (!isAltered) drawGlow(ctx, 0, -4, 42, 'rgba(251, 191, 36, 0.48)');
      ctx.fillStyle = '#b4832c';
      ctx.fillRect(-12, 12, 24, 8);
      ctx.fillStyle = isAltered ? '#334155' : '#fef08a';
      ctx.fillRect(-9, -12, 18, 24);
      ctx.fillStyle = '#b4832c';
      ctx.beginPath();
      ctx.arc(0, -12, 11, Math.PI, 0);
      ctx.fill();
      ctx.restore();

      // 8. Left Star-Atlas Bookshelf Table
      ctx.fillStyle = '#4a2e1d';
      ctx.fillRect(52, 412, 148, 16);
      ctx.fillRect(66, 428, 12, 78);
      ctx.fillRect(176, 428, 12, 78);
      drawBookshelfRow(ctx, 64, 376, 124, 34, 7, -1, -1);
    },
  };
}
