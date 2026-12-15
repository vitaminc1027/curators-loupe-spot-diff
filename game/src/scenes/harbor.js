// Plate II: Midnight Harbor & Lantern Pier (Curator · 8 differences · 95s)
// Primary showcase plate: rich twilight indigo sky, warm glowing lanterns, lighthouse beam,
// moored sailboat, harbor cafe, reflections, and 8 fair, crisp discrepancies.

import { fillGradientRect, drawSoftGlow, drawFivePointStar } from './artHelpers.js';

export const harborScene = {
  id: 'harbor',
  roman: 'Plate II',
  title: 'Midnight Harbor & Lantern Pier',
  tier: 'Curator',
  timeLimit: 95,
  differences: [
    { id: 'h-moon', x: 112, y: 84, r: 30, label: 'Crescent moon orientation' },
    { id: 'h-lighthouse-stripe', x: 492, y: 158, r: 28, label: 'Lighthouse tower crimson band' },
    { id: 'h-pennant', x: 308, y: 122, r: 26, label: 'Sailboat mast pennant direction' },
    { id: 'h-cafe-window', x: 108, y: 244, r: 28, label: 'Harbor cafe upper window glow' },
    { id: 'h-lantern-color', x: 214, y: 252, r: 26, label: 'Pier paper lantern hue' },
    { id: 'h-lifebuoy', x: 326, y: 318, r: 26, label: 'Sailboat hull lifebuoy ring' },
    { id: 'h-seagull', x: 468, y: 392, r: 28, label: 'Perched seagull on mooring bollard' },
    { id: 'h-crate-fish', x: 138, y: 446, r: 30, label: 'Harbor crate coiled rope & lantern' },
  ],

  render(ctx, isAltered, timeSec) {
    // 1. Deep twilight indigo to amber-horizon sky
    fillGradientRect(ctx, 0, 0, 600, 315, [
      [0, '#0e172c'],
      [0.48, '#1b2d52'],
      [0.82, '#3c4368'],
      [1, '#785866'],
    ]);

    // Twinkling stars
    const stars = [
      [52, 42, 1.8], [186, 36, 1.5], [244, 68, 2.0], [362, 44, 1.6],
      [428, 72, 1.9], [545, 48, 1.7], [164, 114, 1.4], [392, 108, 1.5],
      [278, 32, 1.4], [520, 96, 1.3],
    ];
    for (const [sx, sy, sr] of stars) {
      const twinkle = 0.65 + Math.sin(timeSec * 2.2 + sx) * 0.25;
      ctx.fillStyle = `rgba(255, 248, 224, ${twinkle})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Difference 1: Crescent moon orientation at (112, 84)
    drawSoftGlow(ctx, 112, 84, 58, 'rgba(255, 238, 180, 0.28)');
    ctx.save();
    ctx.translate(112, 84);
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#142240';
    ctx.beginPath();
    ctx.arc(isAltered ? -9 : 9, -4, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Distant twilight mountains across the bay
    ctx.fillStyle = '#202b47';
    ctx.beginPath();
    ctx.moveTo(0, 315);
    ctx.lineTo(0, 240);
    ctx.lineTo(130, 195);
    ctx.lineTo(255, 242);
    ctx.lineTo(390, 188);
    ctx.lineTo(520, 234);
    ctx.lineTo(600, 212);
    ctx.lineTo(600, 315);
    ctx.closePath();
    ctx.fill();

    // 2. Lighthouse on rocky headland (right) + sweeping beam
    ctx.save();
    const beamGrad = ctx.createLinearGradient(492, 118, 220, 74);
    beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.36)');
    beamGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(492, 114);
    ctx.lineTo(190, 56);
    ctx.lineTo(190, 116);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Headland rock
    ctx.fillStyle = '#1c2438';
    ctx.beginPath();
    ctx.moveTo(422, 315);
    ctx.quadraticCurveTo(475, 235, 555, 245);
    ctx.lineTo(600, 260);
    ctx.lineTo(600, 315);
    ctx.closePath();
    ctx.fill();

    // Lighthouse tower
    ctx.fillStyle = '#f5eedc';
    ctx.beginPath();
    ctx.moveTo(474, 250);
    ctx.lineTo(482, 126);
    ctx.lineTo(502, 126);
    ctx.lineTo(510, 250);
    ctx.closePath();
    ctx.fill();

    // Difference 2: Lighthouse middle crimson stripe (present in Original, painted navy/missing in Forgery)
    ctx.fillStyle = '#c23b3b';
    ctx.fillRect(479, 200, 26, 18);
    if (!isAltered) {
      ctx.fillStyle = '#c23b3b';
      ctx.fillRect(481, 152, 22, 17);
    }

    // Lighthouse lantern room & dome
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(483, 110, 18, 16);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(479, 124, 26, 4);
    ctx.beginPath();
    ctx.arc(492, 110, 11, Math.PI, 0);
    ctx.fill();
    drawSoftGlow(ctx, 492, 118, 34, 'rgba(254, 240, 138, 0.55)');

    // 3. Harbor water with warm lantern & moon reflections
    fillGradientRect(ctx, 0, 315, 600, 225, [
      [0, '#182b4d'],
      [0.45, '#12223d'],
      [1, '#0c1629'],
    ]);

    // Shimmering water ripples
    for (let i = 0; i < 18; i++) {
      const ry = 326 + i * 11;
      const rx = ((i * 83) % 480) + 30 + Math.sin(timeSec * 1.5 + i) * 4;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(251, 191, 36, 0.16)' : 'rgba(148, 189, 245, 0.12)';
      ctx.fillRect(rx, ry, 28 + (i % 4) * 12, 2.2);
    }

    // 4. Harbor Cafe & Stone Quay (left)
    ctx.fillStyle = '#2e2936';
    ctx.fillRect(14, 184, 146, 136);
    // Sloped slate roof
    ctx.fillStyle = '#1e2638';
    ctx.beginPath();
    ctx.moveTo(6, 186);
    ctx.lineTo(86, 142);
    ctx.lineTo(168, 186);
    ctx.closePath();
    ctx.fill();

    // Warm glowing upper cafe windows (Difference 4: right upper window lit vs dark at 108, 244)
    const drawWindow = (wx, wy, lit) => {
      ctx.fillStyle = lit ? '#fde08d' : '#1b2436';
      ctx.fillRect(wx, wy, 28, 34);
      if (lit) drawSoftGlow(ctx, wx + 14, wy + 17, 26, 'rgba(253, 224, 141, 0.28)');
      ctx.strokeStyle = '#3f3548';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(wx, wy, 28, 34);
      ctx.beginPath();
      ctx.moveTo(wx + 14, wy);
      ctx.lineTo(wx + 14, wy + 34);
      ctx.moveTo(wx, wy + 17);
      ctx.lineTo(wx + 28, wy + 17);
      ctx.stroke();
    };
    drawWindow(42, 224, true);
    drawWindow(96, 224, !isAltered);

    // Striped cafe awning
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#b93838' : '#f3e7d0';
      ctx.fillRect(22 + i * 21, 272, 21, 16);
    }

    // 5. Moored Wooden Sailboat in center bay
    ctx.save();
    // Mast & rigging
    ctx.strokeStyle = '#d6c5a3';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(306, 294);
    ctx.lineTo(306, 118);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(214, 197, 163, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(306, 132);
    ctx.lineTo(240, 294);
    ctx.moveTo(306, 132);
    ctx.lineTo(382, 294);
    ctx.stroke();

    // Furled cream mainsail
    ctx.fillStyle = '#efe5cf';
    ctx.beginPath();
    ctx.moveTo(308, 146);
    ctx.quadraticCurveTo(356, 215, 366, 276);
    ctx.lineTo(308, 276);
    ctx.closePath();
    ctx.fill();

    // Jib sail
    ctx.fillStyle = '#dfd1b4';
    ctx.beginPath();
    ctx.moveTo(302, 162);
    ctx.lineTo(250, 276);
    ctx.lineTo(302, 276);
    ctx.closePath();
    ctx.fill();

    // Difference 3: Masthead pennant direction at (308, 122)
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    if (!isAltered) {
      ctx.moveTo(306, 118);
      ctx.lineTo(334, 124);
      ctx.lineTo(306, 131);
    } else {
      ctx.moveTo(306, 118);
      ctx.lineTo(278, 124);
      ctx.lineTo(306, 131);
    }
    ctx.closePath();
    ctx.fill();

    // Boat hull
    ctx.fillStyle = '#7c3f28';
    ctx.beginPath();
    ctx.moveTo(228, 294);
    ctx.lineTo(392, 294);
    ctx.lineTo(372, 336);
    ctx.lineTo(246, 336);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f5ebd6';
    ctx.fillRect(236, 299, 148, 6);

    // Portholes
    for (const px of [266, 296]) {
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(px, 318, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#b48332';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Difference 6: Lifebuoy ring on starboard hull at (326, 318)
    if (!isAltered) {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(326, 318, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(326, 307);
      ctx.lineTo(326, 312);
      ctx.moveTo(326, 324);
      ctx.lineTo(326, 329);
      ctx.stroke();
    }
    ctx.restore();

    // 6. String of glowing paper lanterns draped across pier posts
    ctx.strokeStyle = '#2b2430';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(154, 214);
    ctx.quadraticCurveTo(222, 268, 286, 232);
    ctx.stroke();

    const lanterns = [
      { x: 180, y: 238, c: '#f59e0b' },
      { x: 214, y: 252, c: isAltered ? '#2dd4bf' : '#ef4444' }, // Difference 5: crimson vs jade lantern
      { x: 250, y: 248, c: '#f59e0b' },
    ];
    for (const l of lanterns) {
      drawSoftGlow(ctx, l.x, l.y, 28, l.c === '#2dd4bf' ? 'rgba(45, 212, 191, 0.38)' : 'rgba(251, 146, 60, 0.4)');
      ctx.fillStyle = l.c;
      ctx.beginPath();
      ctx.ellipse(l.x, l.y, 10, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2b2430';
      ctx.fillRect(l.x - 5, l.y - 14, 10, 3);
      ctx.fillRect(l.x - 4, l.y + 12, 8, 3);
    }

    // 7. Foreground Wooden Pier Deck & Pilings
    fillGradientRect(ctx, 0, 412, 600, 128, [
      [0, '#5a3d2b'],
      [1, '#3b261a'],
    ]);
    ctx.strokeStyle = 'rgba(20, 12, 8, 0.45)';
    ctx.lineWidth = 2;
    for (let y = 428; y < 540; y += 22) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    }

    // Mooring bollards
    for (const bx of [54, 468, 558]) {
      ctx.fillStyle = '#33251e';
      ctx.fillRect(bx - 12, 396, 24, 42);
      ctx.fillStyle = '#4c382c';
      ctx.fillRect(bx - 15, 392, 30, 8);
    }

    // Difference 7: Seagull perched on bollard at (468, 392)
    if (!isAltered) {
      ctx.save();
      ctx.translate(468, 384);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 8, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.ellipse(3, 1, 10, 4.5, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(-11, -7, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(-16, -8);
      ctx.lineTo(-24, -6);
      ctx.lineTo(-16, -4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-13, -8, 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 8. Foreground cargo crates & brass pier lantern (left)
    ctx.fillStyle = '#7b5033';
    ctx.fillRect(72, 434, 62, 54);
    ctx.strokeStyle = '#4a2e1c';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(72, 434, 62, 54);
    ctx.beginPath();
    ctx.moveTo(72, 434);
    ctx.lineTo(134, 488);
    ctx.stroke();

    // Difference 8: Brass deck lantern + coiled rope beside crate at (138, 446)
    ctx.save();
    ctx.translate(152, 466);
    if (!isAltered) {
      // Glowing brass deck lantern
      drawSoftGlow(ctx, 0, -14, 34, 'rgba(253, 224, 71, 0.42)');
      ctx.fillStyle = '#b4832c';
      ctx.fillRect(-10, -2, 20, 6);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-8, -22, 16, 20);
      ctx.fillStyle = '#b4832c';
      ctx.beginPath();
      ctx.arc(0, -24, 10, Math.PI, 0);
      ctx.fill();
    } else {
      // Coiled hemp rope instead of lantern
      ctx.strokeStyle = '#d4b483';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, -4, 15, 7, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -10, 12, 5.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle brass compass star watermark on pier corner
    drawFivePointStar(ctx, 566, 510, 8, 3.5, 'rgba(230, 184, 76, 0.28)');
  },
};
