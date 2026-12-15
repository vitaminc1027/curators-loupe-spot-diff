// Alpine Clocktower & Steam Viaduct — Ultra-dense horological diorama (3 variants).

import { fillGrad, drawGlow, drawMasonry, drawClockDial, drawUvForgeryMark } from '../art/GouachePainter.js';

export function createAlpinePlate(variant) {
  const palettes = {
    winter: {
      roman: 'Plate III', title: 'Alpine Clocktower & Steam Viaduct', tier: 'Apprentice',
      timeLimit: 95, sky: [[0, '#1e3a5f'], [0.6, '#6495c4'], [1, '#e2e8f0']],
      wall: '#463326', gear: '#d4a23d',
    },
    amber: {
      roman: 'Plate VII', title: 'Amber Gearworks Belfry', tier: 'Curator',
      timeLimit: 90, sky: [[0, '#3b1d5e'], [0.55, '#b45309'], [1, '#fde68a']],
      wall: '#3c261b', gear: '#e6b84c',
    },
    midnight: {
      roman: 'Plate XI', title: 'Midnight Express Chime', tier: 'Grandmaster',
      timeLimit: 85, sky: [[0, '#090e1f'], [0.6, '#1e293b'], [1, '#475569']],
      wall: '#2b201b', gear: '#c89b3c',
    },
  };
  const pal = palettes[variant];

  const differences = [
    { id: `alp-${variant}-train`, x: 118, y: 186, r: 24, kind: 'count', label: 'Alpine viaduct steam train car count' },
    { id: `alp-${variant}-dial`, x: 300, y: 142, r: 28, kind: 'clock', label: 'Great belfry clock dial hands' },
    { id: `alp-${variant}-gear`, x: 472, y: 162, r: 26, kind: 'prop', label: 'Interlocking bronze escapement cog' },
    { id: `alp-${variant}-baro`, x: 526, y: 274, r: 24, kind: 'pose', label: 'Wall mercury barometer needle angle' },
    { id: `alp-${variant}-pend`, x: 300, y: 286, r: 24, kind: 'hue', label: 'Belfry pendulum counterweight metal' },
    { id: `alp-${variant}-lamp`, x: 116, y: 318, r: 26, kind: 'hue', label: 'Watchmaker banker lamp glass shade' },
    { id: `alp-${variant}-cup`, x: 224, y: 392, r: 24, kind: 'prop', label: 'Porcelain teacup brass spoon & saucer' },
    { id: `alp-${variant}-blueprint`, x: 422, y: 392, r: 24, kind: 'light', label: 'Horology drafting desk candle flame' },
    { id: `alp-${variant}-uv`, x: 368, y: 468, r: 26, kind: 'uv', uvOnly: true, label: 'UV forged serial plate on oak workbench' },
  ];

  return {
    id: `alpine-${variant}`,
    roman: pal.roman,
    title: pal.title,
    tier: pal.tier,
    timeLimit: pal.timeLimit,
    differences,

    render(ctx, isAltered, timeSec, uvPass = false) {
      if (uvPass) {
        if (isAltered) drawUvForgeryMark(ctx, 368, 468, 'serial');
        return;
      }

      // Stone & timber clocktower wall
      drawMasonry(ctx, 0, 0, 600, 405, pal.wall, 'rgba(15,10,8,0.28)', 14, 10);

      // 1. Arched Alpine Panorama Window (left) showing stone viaduct & steaming train
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(32, 256);
      ctx.lineTo(32, 96);
      ctx.arc(118, 96, 86, Math.PI, 0);
      ctx.lineTo(204, 256);
      ctx.closePath();
      ctx.clip();

      fillGrad(ctx, 32, 10, 172, 246, pal.sky);
      // Snow peaks
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(32, 256);
      ctx.lineTo(78, 124);
      ctx.lineTo(132, 188);
      ctx.lineTo(176, 114);
      ctx.lineTo(204, 256);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(78, 124);
      ctx.lineTo(62, 156);
      ctx.lineTo(80, 148);
      ctx.lineTo(94, 158);
      ctx.closePath();
      ctx.fill();

      // Stone railway viaduct arches
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(32, 198, 172, 58);
      for (let ax = 54; ax <= 182; ax += 42) {
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(ax, 256, 14, Math.PI, 0);
        ctx.fill();
      }

      // Difference 1: Red Alpine Express cars (3 cars vs 2 cars at 118, 186)
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(148, 182, 28, 16); // locomotive
      ctx.fillStyle = 'rgba(248,250,252,0.85)';
      ctx.beginPath();
      ctx.arc(166, 170, 7, 0, Math.PI * 2);
      ctx.arc(154, 164, 9, 0, Math.PI * 2);
      ctx.fill();
      const cars = isAltered ? [116] : [84, 116];
      for (const cx of cars) {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(cx, 184, 26, 14);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(cx + 4, 187, 6, 5);
        ctx.fillRect(cx + 15, 187, 6, 5);
      }
      ctx.restore();

      ctx.strokeStyle = '#241812';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(32, 256);
      ctx.lineTo(32, 96);
      ctx.arc(118, 96, 86, Math.PI, 0);
      ctx.lineTo(204, 256);
      ctx.closePath();
      ctx.stroke();

      // 2. Giant Center Belfry Clock & Interlocking Brass Gearwork
      const drawCog = (gx, gy, r, teeth, rot, color) => {
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(rot);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < teeth; i++) {
          const a = (i * Math.PI * 2) / teeth;
          ctx.fillRect(Math.cos(a) * r - 3, Math.sin(a) * r - 3, 6, 6);
        }
        ctx.fillStyle = pal.wall;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      drawCog(386, 112, 34, 12, timeSec * 0.35, '#a87d28');
      drawCog(446, 206, 28, 10, -timeSec * 0.45, '#c89b3c');
      // Difference 3: Extra bronze escapement cog at (472, 162)
      if (!isAltered) {
        drawCog(472, 152, 22, 8, timeSec * 0.6, '#facc15');
      }

      // Swinging pendulum behind center dial (Difference 5: gold vs steel bob at 300, 286)
      const swing = Math.sin(timeSec * 2) * 8;
      ctx.strokeStyle = '#d4a23d';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(300, 194);
      ctx.lineTo(300 + swing, 288);
      ctx.stroke();
      ctx.fillStyle = isAltered ? '#94a3b8' : '#e6b84c';
      ctx.beginPath();
      ctx.arc(300 + swing, 288, 16, 0, Math.PI * 2);
      ctx.fill();

      // Difference 2: Great clock dial hands at (300, 142)
      drawClockDial(ctx, 300, 142, 54, isAltered ? 2.1 : -1.2, isAltered ? -0.5 : 0.72, pal.gear);

      // Difference 4: Brass Wall Barometer needle angle at (526, 274)
      ctx.save();
      ctx.translate(526, 274);
      ctx.fillStyle = '#c89b3c';
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#faf3e1';
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(isAltered ? 1.15 : -0.95);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(0, -18);
      ctx.stroke();
      ctx.restore();

      // 3. Solid Oak Horology Workbench
      fillGrad(ctx, 0, 398, 600, 142, [[0, '#85532f'], [0.2, '#633b20'], [1, '#3d2413']]);
      ctx.fillStyle = '#a36b41';
      ctx.fillRect(0, 390, 600, 10);
      ctx.strokeStyle = '#2e1a0e';
      ctx.lineWidth = 3;
      ctx.strokeRect(42, 434, 220, 80);
      ctx.strokeRect(284, 434, 274, 80);

      // Difference 6: Banker lamp glass shade hue at (116, 318)
      drawGlow(ctx, 116, 344, 82, isAltered ? 'rgba(251, 146, 60, 0.28)' : 'rgba(52, 211, 153, 0.25)');
      ctx.fillStyle = '#b4832c';
      ctx.fillRect(96, 384, 40, 7);
      ctx.fillRect(112, 324, 8, 60);
      ctx.fillStyle = isAltered ? '#d97706' : '#15803d';
      ctx.beginPath();
      ctx.moveTo(82, 330);
      ctx.lineTo(94, 302);
      ctx.lineTo(138, 302);
      ctx.lineTo(150, 330);
      ctx.closePath();
      ctx.fill();

      // Difference 7: Porcelain Teacup & Saucer at (224, 392)
      ctx.save();
      ctx.translate(224, 386);
      if (!isAltered) {
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.ellipse(0, 7, 24, 5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-14, -14, 28, 20);
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-14, -9);
      ctx.lineTo(14, -9);
      ctx.stroke();
      ctx.restore();

      // Difference 8: Blueprint Drafting Candle flame at (422, 392)
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(324, 366, 134, 28);
      ctx.strokeStyle = 'rgba(219,234,254,0.7)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(330, 370, 122, 20);
      ctx.fillStyle = '#faf3e1';
      ctx.fillRect(418, 362, 8, 24);
      if (!isAltered) {
        drawGlow(ctx, 422, 355, 24, 'rgba(253, 224, 71, 0.5)');
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.ellipse(422, 355, 4, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  };
}
