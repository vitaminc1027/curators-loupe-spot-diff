// Plate III: Clockmaker's Alpine Workshop (Artisan · 9 differences · 100s)

import { fillGradientRect, drawSoftGlow, drawClockFace } from './artHelpers.js';

export const clockmakerScene = {
  id: 'clockmaker',
  roman: 'Plate III',
  title: "Clockmaker's Alpine Workshop",
  tier: 'Artisan',
  timeLimit: 100,
  differences: [
    { id: 'k-peak-sun', x: 126, y: 112, r: 26, label: 'Alpine window morning sun disk' },
    { id: 'k-cuckoo-bird', x: 304, y: 106, r: 26, label: 'Cuckoo clock carved wooden bird' },
    { id: 'k-cuckoo-time', x: 304, y: 162, r: 26, label: 'Cuckoo clock dial hands' },
    { id: 'k-blueprint-gear', x: 472, y: 156, r: 28, label: 'Drafting blueprint gear annotation' },
    { id: 'k-pendulum', x: 526, y: 312, r: 26, label: 'Grandfather clock pendulum bob' },
    { id: 'k-lamp-shade', x: 162, y: 304, r: 28, label: 'Banker lamp glass shade tint' },
    { id: 'k-teacup', x: 256, y: 392, r: 26, label: 'Porcelain teacup stripe & saucer' },
    { id: 'k-gears', x: 368, y: 404, r: 26, label: 'Workbench brass cogwheel count' },
    { id: 'k-drawer-knob', x: 184, y: 474, r: 26, label: 'Oak workbench drawer brass pull' },
  ],

  render(ctx, isAltered, timeSec) {
    // 1. Warm paneled workshop wall
    fillGradientRect(ctx, 0, 0, 600, 395, [
      [0, '#3a2a20'],
      [0.55, '#4d3728'],
      [1, '#36261c'],
    ]);

    // Vertical wood planking lines
    ctx.strokeStyle = 'rgba(20, 12, 8, 0.25)';
    ctx.lineWidth = 1.5;
    for (let x = 36; x < 600; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 395);
      ctx.stroke();
    }

    // 2. Frosted Alpine Window (left)
    ctx.save();
    ctx.fillStyle = '#241912';
    ctx.fillRect(42, 54, 152, 186);
    fillGradientRect(ctx, 50, 62, 136, 170, [
      [0, '#93c5fd'],
      [0.65, '#dbeafe'],
      [1, '#fef3c7'],
    ]);

    // Difference 1: Warm alpine sun disk visible in Original, hidden behind peak in Forgery
    if (!isAltered) {
      drawSoftGlow(ctx, 126, 112, 32, 'rgba(254, 240, 138, 0.65)');
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(126, 112, 14, 0, Math.PI * 2);
      ctx.fill();
    }

    // Snow-capped alpine peaks
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.moveTo(50, 232);
    ctx.lineTo(94, 142);
    ctx.lineTo(138, 196);
    ctx.lineTo(168, 136);
    ctx.lineTo(186, 232);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(94, 142);
    ctx.lineTo(80, 168);
    ctx.lineTo(96, 162);
    ctx.lineTo(108, 170);
    ctx.closePath();
    ctx.fill();

    // Window mullions
    ctx.strokeStyle = '#3c281c';
    ctx.lineWidth = 6;
    ctx.strokeRect(50, 62, 136, 170);
    ctx.beginPath();
    ctx.moveTo(118, 62);
    ctx.lineTo(118, 232);
    ctx.moveTo(50, 147);
    ctx.lineTo(186, 147);
    ctx.stroke();
    ctx.restore();

    // 3. Carved Wooden Cuckoo Clock (center wall)
    ctx.save();
    ctx.translate(304, 154);
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(-46, -42, 92, 112);
    // Chalet roof
    ctx.fillStyle = '#472a18';
    ctx.beginPath();
    ctx.moveTo(-60, -34);
    ctx.lineTo(0, -82);
    ctx.lineTo(60, -34);
    ctx.closePath();
    ctx.fill();
    // Little bird niche above dial
    ctx.fillStyle = '#1f140d';
    ctx.beginPath();
    ctx.arc(0, -48, 11, Math.PI, 0);
    ctx.lineTo(11, -36);
    ctx.lineTo(-11, -36);
    ctx.closePath();
    ctx.fill();
    // Difference 2: Perched golden cuckoo bird in niche
    if (!isAltered) {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, -44, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(5, -45);
      ctx.lineTo(12, -43);
      ctx.lineTo(5, -41);
      ctx.closePath();
      ctx.fill();
    }
    // Hanging brass weights
    ctx.strokeStyle = '#c89b3c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-20, 70);
    ctx.lineTo(-20, 142);
    ctx.moveTo(20, 70);
    ctx.lineTo(20, 128);
    ctx.stroke();
    ctx.fillStyle = '#b4822c';
    ctx.fillRect(-25, 138, 10, 22);
    ctx.fillRect(15, 124, 10, 22);
    ctx.restore();

    // Difference 3: Cuckoo clock hands time at (304, 162)
    drawClockFace(
      ctx,
      304,
      162,
      28,
      isAltered ? 1.85 : -1.05,
      isAltered ? -0.45 : 0.65,
      '#d4a23d'
    );

    // 4. Pinned Horological Blueprint (upper right)
    ctx.save();
    ctx.translate(454, 152);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(-52, -44, 104, 88);
    ctx.strokeStyle = 'rgba(219, 234, 254, 0.72)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-44, -36, 88, 72);
    // Technical circles
    ctx.beginPath();
    ctx.arc(-14, 0, 20, 0, Math.PI * 2);
    ctx.stroke();
    // Difference 4: Second interlocking gear circle on blueprint right side
    if (!isAltered) {
      ctx.beginPath();
      ctx.arc(18, 4, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, -14);
      ctx.lineTo(18, 22);
      ctx.moveTo(0, 4);
      ctx.lineTo(36, 4);
      ctx.stroke();
    }
    ctx.restore();

    // 5. Tall Grandfather Clock Case (far right)
    ctx.fillStyle = '#432818';
    ctx.fillRect(492, 188, 72, 232);
    ctx.fillStyle = '#1f1510';
    ctx.fillRect(504, 254, 48, 124);
    drawClockFace(ctx, 528, 220, 22, -2.1, 0.4, '#d4a23d');

    // Difference 5: Swinging brass pendulum bob position & size at (526, 312)
    const swing = Math.sin(timeSec * 2.2) * 5;
    ctx.strokeStyle = '#d4a23d';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(528, 258);
    ctx.lineTo(528 + swing, isAltered ? 350 : 316);
    ctx.stroke();
    ctx.fillStyle = isAltered ? '#94a3b8' : '#e6b84c';
    ctx.beginPath();
    ctx.arc(528 + swing, isAltered ? 350 : 316, 12, 0, Math.PI * 2);
    ctx.fill();

    // 6. Solid Oak Watchmaker's Workbench
    fillGradientRect(ctx, 0, 392, 600, 148, [
      [0, '#8d5b36'],
      [0.2, '#704526'],
      [1, '#4a2d18'],
    ]);
    ctx.fillStyle = '#a87247';
    ctx.fillRect(0, 384, 600, 12);

    // Workbench drawers
    ctx.strokeStyle = '#3b2313';
    ctx.lineWidth = 3;
    ctx.strokeRect(44, 428, 210, 86);
    ctx.strokeRect(274, 428, 210, 86);

    // Difference 9: Left drawer brass pull missing in Forgery at (184, 474)
    if (!isAltered) {
      ctx.fillStyle = '#e6b84c';
      ctx.beginPath();
      ctx.roundRect(128, 466, 44, 12, 6);
      ctx.fill();
    } else {
      ctx.fillStyle = '#2d1a0e';
      ctx.beginPath();
      ctx.arc(138, 472, 3.5, 0, Math.PI * 2);
      ctx.arc(162, 472, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#e6b84c';
    ctx.beginPath();
    ctx.roundRect(358, 466, 44, 12, 6);
    ctx.fill();

    // 7. Brass Banker's Lamp on left workbench (Difference 6: emerald vs amber shade at 162, 304)
    drawSoftGlow(ctx, 162, 338, 95, isAltered ? 'rgba(251, 146, 60, 0.25)' : 'rgba(52, 211, 153, 0.22)');
    ctx.fillStyle = '#b4832c';
    ctx.fillRect(142, 378, 40, 8);
    ctx.fillRect(158, 316, 8, 62);
    ctx.fillStyle = isAltered ? '#d97706' : '#15803d';
    ctx.beginPath();
    ctx.moveTo(126, 322);
    ctx.lineTo(138, 294);
    ctx.lineTo(186, 294);
    ctx.lineTo(198, 322);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(132, 322, 60, 4);

    // 8. Steaming Porcelain Teacup on bench (Difference 7: cobalt rim stripe & saucer)
    ctx.save();
    ctx.translate(256, 384);
    if (!isAltered) {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(0, 8, 26, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(-16, -16, 32, 24, [3, 3, 12, 12]);
    ctx.fill();
    ctx.strokeStyle = isAltered ? '#e11d48' : '#2563eb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-15, -10);
    ctx.lineTo(15, -10);
    ctx.stroke();
    // Handle
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(16, -4, 7, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.restore();

    // 9. Scattered Brass Watchmaker Gears on bench (Difference 8: 3 gears vs 2 gears at 368, 404)
    const drawGear = (gx, gy, gr, color) => {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, gr, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.fillRect(Math.cos(a) * gr - 2.5, Math.sin(a) * gr - 2.5, 5, 5);
      }
      ctx.fillStyle = '#5c381f';
      ctx.beginPath();
      ctx.arc(0, 0, gr * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawGear(344, 388, 13, '#d4a23d');
    drawGear(392, 386, 11, '#b88628');
    if (!isAltered) {
      drawGear(368, 404, 10, '#facc15');
    }
  },
};
