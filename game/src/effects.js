// Celebratory find bursts, floating callouts, miss crosses, and tactile screen shake.

export class ParticleSystem {
  constructor() {
    this.sparks = [];
    this.callouts = [];
    this.misses = [];
    this.ripples = [];
    this.shakeTime = 0;
  }

  clear() {
    this.sparks = [];
    this.callouts = [];
    this.misses = [];
    this.ripples = [];
    this.shakeTime = 0;
  }

  spawnFoundBurst(x, y, points, streak) {
    this.ripples.push({
      x,
      y,
      radius: 10,
      maxRadius: 56,
      alpha: 1,
      color: '#2dd4bf',
    });

    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 * i) / 16 + (i % 2) * 0.14;
      const speed = 42 + (i % 4) * 24;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.55 + (i % 3) * 0.12,
        maxLife: 0.75,
        size: 2.5 + (i % 3) * 1.1,
        color: i % 2 === 0 ? '#e6b84c' : '#2dd4bf',
      });
    }

    const label = streak > 1 ? `+${points}  ×${streak}` : `+${points}`;
    this.callouts.push({
      x,
      y: Math.max(36, y - 46),
      text: label,
      color: '#fef08a',
      bg: 'rgba(18, 28, 38, 0.92)',
      life: 1.25,
      maxLife: 1.25,
    });
  }

  spawnMiss(x, y, penaltySeconds) {
    this.misses.push({
      x,
      y,
      life: 0.95,
      maxLife: 0.95,
    });
    this.callouts.push({
      x,
      y: Math.max(36, y - 20),
      text: `-${penaltySeconds}s`,
      color: '#ffe4e6',
      bg: 'rgba(190, 18, 60, 0.92)',
      life: 1.05,
      maxLife: 1.05,
    });
    this.shakeTime = 0.24;
  }

  update(dt) {
    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
    }

    for (const s of this.sparks) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.93;
      s.vy *= 0.93;
      s.life -= dt;
    }
    this.sparks = this.sparks.filter((s) => s.life > 0);

    for (const r of this.ripples) {
      r.radius += (r.maxRadius - r.radius) * Math.min(1, dt * 8);
      r.alpha -= dt * 1.65;
    }
    this.ripples = this.ripples.filter((r) => r.alpha > 0.02);

    for (const c of this.callouts) {
      c.y -= dt * 24;
      c.life -= dt;
    }
    this.callouts = this.callouts.filter((c) => c.life > 0);

    for (const m of this.misses) {
      m.life -= dt;
    }
    this.misses = this.misses.filter((m) => m.life > 0);
  }

  getShakeOffset(timeSec) {
    if (this.shakeTime <= 0) return { dx: 0, dy: 0 };
    const mag = (this.shakeTime / 0.24) * 5;
    return {
      dx: Math.sin(timeSec * 65) * mag,
      dy: Math.cos(timeSec * 52) * mag * 0.6,
    };
  }

  draw(ctx) {
    for (const r of this.ripples) {
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = Math.max(0, r.alpha);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (const s of this.sparks) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const m of this.misses) {
      const alpha = Math.min(1, (m.life / m.maxLife) * 1.4);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x - 11, m.y - 11);
      ctx.lineTo(m.x + 11, m.y + 11);
      ctx.moveTo(m.x + 11, m.y - 11);
      ctx.lineTo(m.x - 11, m.y + 11);
      ctx.stroke();
      ctx.restore();
    }

    for (const c of this.callouts) {
      const alpha = Math.min(1, (c.life / c.maxLife) * 1.5);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '700 14px "Segoe UI", system-ui, sans-serif';
      const padX = 9;
      const metrics = ctx.measureText(c.text);
      const boxW = metrics.width + padX * 2;
      const boxH = 24;
      const bx = Math.max(8, Math.min(600 - boxW - 8, c.x - boxW / 2));
      const by = c.y - boxH / 2;

      ctx.fillStyle = c.bg;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 6);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = c.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.text, bx + boxW / 2, by + boxH / 2 + 0.5);
      ctx.restore();
    }
  }
}
