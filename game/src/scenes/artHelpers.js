// Shared painterly canvas helpers for Curator's Loupe illustrated plates.

export function fillGradientRect(ctx, x, y, w, h, stops, horizontal = false) {
  const g = horizontal
    ? ctx.createLinearGradient(x, y, x + w, y)
    : ctx.createLinearGradient(x, y, x, y + h);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function drawSoftGlow(ctx, x, y, radius, innerColor, outerColor = 'rgba(0,0,0,0)') {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, innerColor);
  g.addColorStop(1, outerColor);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function drawClockFace(ctx, x, y, r, hourAngle, minuteAngle, rimColor = '#c89b3c') {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = '#2b241c';
  ctx.beginPath();
  ctx.arc(0, 0, r + 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#faf3e3';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Twelve hour ticks
  ctx.strokeStyle = '#3c3024';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const inner = i % 3 === 0 ? r * 0.72 : r * 0.82;
    ctx.lineWidth = i % 3 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
    ctx.lineTo(Math.cos(a) * (r * 0.92), Math.sin(a) * (r * 0.92));
    ctx.stroke();
  }

  // Hour hand
  ctx.strokeStyle = '#1f1914';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(hourAngle) * r * 0.52, Math.sin(hourAngle) * r * 0.52);
  ctx.stroke();

  // Minute hand
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(minuteAngle) * r * 0.76, Math.sin(minuteAngle) * r * 0.76);
  ctx.stroke();

  ctx.fillStyle = rimColor;
  ctx.beginPath();
  ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawFernLeaf(ctx, x, y, angle, length, color = '#2f7a57') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.5, -length * 0.14, length, 0);
  ctx.stroke();

  ctx.fillStyle = color;
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const lx = length * t;
    const ly = -Math.sin(t * Math.PI) * length * 0.08;
    const leafSize = (1 - t * 0.55) * 9;
    ctx.beginPath();
    ctx.ellipse(lx, ly - leafSize * 0.55, leafSize * 0.75, leafSize * 0.34, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(lx, ly + leafSize * 0.55, leafSize * 0.75, leafSize * 0.34, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawFivePointStar(ctx, x, y, outerR, innerR, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
