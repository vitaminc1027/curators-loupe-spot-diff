// Procedural gouache, masonry, timber, bookshelf, foliage, and UV-varnish painter primitives.

export function fillGrad(ctx, x, y, w, h, stops, horiz = false) {
  const g = horiz ? ctx.createLinearGradient(x, y, x + w, y) : ctx.createLinearGradient(x, y, x, y + h);
  for (const [t, c] of stops) g.addColorStop(t, c);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function drawGlow(ctx, x, y, r, inner, outer = 'rgba(0,0,0,0)') {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function drawMasonry(ctx, x, y, w, h, baseColor, mortarColor, rows = 8, cols = 6) {
  ctx.fillStyle = baseColor;
  ctx.fillRect(x, y, w, h);
  const rh = h / rows;
  const cw = w / cols;
  ctx.strokeStyle = mortarColor;
  ctx.lineWidth = 1;
  for (let r = 0; r < rows; r++) {
    const ry = y + r * rh;
    ctx.beginPath();
    ctx.moveTo(x, ry);
    ctx.lineTo(x + w, ry);
    ctx.stroke();
    const offset = (r % 2) * (cw * 0.5);
    for (let c = 0; c <= cols; c++) {
      const cx = x + c * cw - offset;
      if (cx > x && cx < x + w) {
        ctx.beginPath();
        ctx.moveTo(cx, ry);
        ctx.lineTo(cx, ry + rh);
        ctx.stroke();
      }
      if ((r * 7 + c * 13) % 5 === 0) {
        ctx.fillStyle = 'rgba(0,0,0,0.07)';
        ctx.fillRect(Math.max(x, cx), ry + 1, Math.min(cw - 1, x + w - cx), rh - 2);
      }
    }
  }
}

export function drawTiledRoof(ctx, x, y, w, h, base, shadow) {
  fillGrad(ctx, x, y, w, h, [[0, base], [1, shadow]]);
  ctx.strokeStyle = 'rgba(18, 12, 10, 0.32)';
  ctx.lineWidth = 1.1;
  for (let ry = y + 6; ry < y + h; ry += 7) {
    for (let rx = x; rx < x + w; rx += 12) {
      ctx.beginPath();
      ctx.arc(rx + ((ry % 14) ? 6 : 0), ry, 6, 0, Math.PI);
      ctx.stroke();
    }
  }
}

export function drawShutteredWindow(ctx, x, y, w, h, lit, shutterColor, shutterOpen = true, flowerHue = null) {
  // Warm light halo if lit
  if (lit) drawGlow(ctx, x + w / 2, y + h / 2, w * 1.15, 'rgba(253, 224, 130, 0.34)');
  ctx.fillStyle = lit ? '#fde08d' : '#1b2436';
  ctx.fillRect(x, y, w, h);

  // Interior shadow or drapery silhouette
  if (lit) {
    ctx.fillStyle = 'rgba(180, 90, 40, 0.22)';
    ctx.fillRect(x, y, w * 0.22, h);
    ctx.fillRect(x + w * 0.78, y, w * 0.22, h);
  }

  // Mullions & frame
  ctx.strokeStyle = '#312622';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h * 0.48);
  ctx.lineTo(x + w, y + h * 0.48);
  ctx.stroke();

  // Louvered shutters
  const sw = shutterOpen ? Math.max(7, w * 0.34) : w * 0.48;
  ctx.fillStyle = shutterColor;
  if (shutterOpen) {
    ctx.fillRect(x - sw - 1, y, sw, h);
    ctx.fillRect(x + w + 1, y, sw, h);
  } else {
    ctx.fillRect(x + 1, y, sw, h);
    ctx.fillRect(x + w - sw - 1, y, sw, h);
  }

  // Stone sill & optional flower box
  ctx.fillStyle = '#d6c7ae';
  ctx.fillRect(x - 4, y + h, w + 8, 4);
  if (flowerHue) {
    ctx.fillStyle = '#7c4328';
    ctx.fillRect(x - 2, y + h - 4, w + 4, 7);
    for (let i = 0; i < 4; i++) {
      const fx = x + 4 + i * ((w - 8) / 3);
      ctx.fillStyle = '#2d7a4f';
      ctx.beginPath();
      ctx.arc(fx, y + h - 6, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = flowerHue;
      ctx.beginPath();
      ctx.arc(fx, y + h - 8, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawBookshelfRow(ctx, x, y, w, h, seed = 1, tiltIndex = -1, missingIndex = -1) {
  ctx.fillStyle = '#2b1b12';
  ctx.fillRect(x, y, w, h);
  const colors = ['#991b1b', '#1e3a5f', '#14532d', '#854d0e', '#581c87', '#7c2d12', '#115e59'];
  let bx = x + 3;
  let i = 0;
  while (bx < x + w - 8) {
    const bw = 6 + ((seed + i * 5) % 5);
    const bh = h - 4 - ((seed + i * 7) % 7);
    if (i !== missingIndex) {
      ctx.save();
      if (i === tiltIndex) {
        ctx.translate(bx + bw / 2, y + h - 2);
        ctx.rotate(0.24);
        ctx.fillStyle = colors[(seed + i) % colors.length];
        ctx.fillRect(-bw / 2, -bh, bw, bh);
      } else {
        ctx.fillStyle = colors[(seed + i) % colors.length];
        ctx.fillRect(bx, y + h - bh - 1, bw, bh);
        ctx.fillStyle = 'rgba(230, 184, 76, 0.55)';
        ctx.fillRect(bx + 1, y + h - bh + 4, bw - 2, 1.5);
      }
      ctx.restore();
    }
    bx += bw + 1.5;
    i += 1;
  }
  ctx.fillStyle = '#6f4528';
  ctx.fillRect(x - 2, y + h - 1, w + 4, 4);
}

export function drawClockDial(ctx, x, y, r, hourA, minA, rim = '#d4a23d') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#241b15';
  ctx.beginPath();
  ctx.arc(0, 0, r + 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#faf3e1';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.strokeStyle = '#3c3024';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.lineWidth = i % 3 === 0 ? 1.8 : 1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.74, Math.sin(a) * r * 0.74);
    ctx.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92);
    ctx.stroke();
  }
  ctx.strokeStyle = '#181410';
  ctx.lineCap = 'round';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(hourA) * r * 0.52, Math.sin(hourA) * r * 0.52);
  ctx.stroke();
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(minA) * r * 0.78, Math.sin(minA) * r * 0.78);
  ctx.stroke();
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawStar(ctx, x, y, outerR, innerR, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Ultraviolet fluorescent varnish stamp revealed only inside the UV Blacklight Lens
export function drawUvForgeryMark(ctx, x, y, kind = 'sigil') {
  ctx.save();
  ctx.translate(x, y);
  drawGlow(ctx, 0, 0, 32, 'rgba(167, 139, 250, 0.55)', 'rgba(124, 58, 237, 0)');
  ctx.strokeStyle = '#e879f9';
  ctx.fillStyle = '#f0abfc';
  ctx.lineWidth = 2.2;
  if (kind === 'sigil') {
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-10, 6);
    ctx.lineTo(0, -11);
    ctx.lineTo(10, 6);
    ctx.closePath();
    ctx.stroke();
  } else if (kind === 'crest') {
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(12, -5);
    ctx.lineTo(8, 12);
    ctx.lineTo(0, 16);
    ctx.lineTo(-8, 12);
    ctx.lineTo(-12, -5);
    ctx.closePath();
    ctx.stroke();
    ctx.font = '700 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FAKE', 0, 1);
  } else {
    ctx.font = 'italic 700 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('UV·IV', 0, 0);
    ctx.strokeRect(-18, -10, 36, 20);
  }
  ctx.restore();
}
