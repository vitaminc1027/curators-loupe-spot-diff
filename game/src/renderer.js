// Twin high-DPI canvas renderer with synced reticle, 2.2x brass magnifying loupe,
// 365nm UV Blacklight Lens, Forger wax seals, found ink rings, and golden hint sonar.

export const SCENE_W = 600;
export const SCENE_H = 540;

export class TwinCanvasRenderer {
  constructor(leftCanvas, rightCanvas, engine, particles) {
    this.leftCanvas = leftCanvas;
    this.rightCanvas = rightCanvas;
    this.leftCtx = leftCanvas.getContext('2d');
    this.rightCtx = rightCanvas.getContext('2d');
    this.engine = engine;
    this.particles = particles;

    this.leftBuffer = document.createElement('canvas');
    this.rightBuffer = document.createElement('canvas');
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.grainPattern = this.createPaperGrain();
    this.configureCanvasSize();
  }

  configureCanvasSize() {
    const w = Math.round(SCENE_W * this.dpr);
    const h = Math.round(SCENE_H * this.dpr);
    for (const c of [this.leftCanvas, this.rightCanvas, this.leftBuffer, this.rightBuffer]) {
      c.width = w;
      c.height = h;
    }
  }

  createPaperGrain() {
    const tile = document.createElement('canvas');
    tile.width = 96;
    tile.height = 96;
    const tctx = tile.getContext('2d');
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 460; i++) {
      const x = rand() * 96;
      const y = rand() * 96;
      tctx.fillStyle = rand() > 0.5 ? 'rgba(255,248,232,0.032)' : 'rgba(18,22,30,0.04)';
      tctx.fillRect(x, y, 1.5, 1.5);
    }
    return tile;
  }

  renderFrame(timeSec) {
    const scene = this.engine.currentScene;
    const shake = this.particles.getShakeOffset(timeSec);
    this.renderPanel(this.leftCtx, this.leftBuffer, scene, false, 'left', timeSec, shake);
    this.renderPanel(this.rightCtx, this.rightBuffer, scene, true, 'right', timeSec, shake);
  }

  renderPanel(ctx, buffer, scene, isAltered, side, timeSec, shake) {
    const bctx = buffer.getContext('2d');
    bctx.save();
    bctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    bctx.clearRect(0, 0, SCENE_W, SCENE_H);

    scene.render(bctx, isAltered, timeSec, false);

    const pat = bctx.createPattern(this.grainPattern, 'repeat');
    if (pat) {
      bctx.fillStyle = pat;
      bctx.fillRect(0, 0, SCENE_W, SCENE_H);
    }
    const vig = bctx.createRadialGradient(300, 270, 200, 300, 270, 410);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(12,14,20,0.24)');
    bctx.fillStyle = vig;
    bctx.fillRect(0, 0, SCENE_W, SCENE_H);
    bctx.restore();

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.drawImage(buffer, shake.dx * this.dpr, shake.dy * this.dpr);
    ctx.setTransform(this.dpr, 0, 0, this.dpr, shake.dx * this.dpr, shake.dy * this.dpr);

    // Draw UV Blacklight Lens revealing invisible varnish lies inside the beam
    if (this.engine.cursor.visible && this.engine.status === 'playing' && this.engine.uvEnabled) {
      this.drawUvBlacklightBeam(ctx, scene, isAltered, this.engine.cursor.x, this.engine.cursor.y, timeSec);
    }

    // Draw found markers & Rival Forger wax seals on BOTH plates
    this.drawFoundMarkers(ctx, scene, timeSec);
    this.drawForgerWaxSeals(ctx, scene);

    if (this.engine.activeHint) {
      this.drawHintSonar(ctx, this.engine.activeHint, timeSec);
    }

    this.particles.draw(ctx);

    if (this.engine.cursor.visible && this.engine.status === 'playing' && !this.engine.uvEnabled) {
      if (this.engine.loupeEnabled) {
        this.drawMagnifyingLoupe(ctx, buffer, this.engine.cursor.x, this.engine.cursor.y, side === this.engine.cursor.activeSide);
      } else {
        this.drawSyncedReticle(ctx, this.engine.cursor.x, this.engine.cursor.y, side === this.engine.cursor.activeSide);
      }
    }

    ctx.restore();
  }

  drawUvBlacklightBeam(ctx, scene, isAltered, x, y, timeSec) {
    const r = 68;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();

    // Deep ultraviolet filter tint inside beam
    ctx.fillStyle = 'rgba(28, 12, 68, 0.62)';
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    // Render scene's invisible UV varnish layer inside the beam!
    scene.render(ctx, isAltered, timeSec, true);

    const beamGrad = ctx.createRadialGradient(x, y, 8, x, y, r);
    beamGrad.addColorStop(0, 'rgba(192, 132, 252, 0.22)');
    beamGrad.addColorStop(1, 'rgba(88, 28, 135, 0.35)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();

    // Glowing violet lamp rim + "UV 365nm" micro-pill
    ctx.save();
    ctx.strokeStyle = 'rgba(15, 10, 32, 0.85)';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#d946ef';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(24, 12, 52, 0.94)';
    ctx.beginPath();
    ctx.roundRect(x - 34, y - r - 22, 68, 18, 5);
    ctx.fill();
    ctx.strokeStyle = '#e879f9';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#f5d0fe';
    ctx.font = '700 10px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('UV 365nm', x, y - r - 13);
    ctx.restore();
  }

  drawForgerWaxSeals(ctx, scene) {
    for (const diffId of this.engine.forger.sealedIds) {
      const diff = scene.differences.find((d) => d.id === diffId);
      if (!diff) continue;
      ctx.save();
      ctx.translate(diff.x, diff.y);
      ctx.fillStyle = 'rgba(159, 18, 57, 0.88)';
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fda4af';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.fillStyle = '#fff1f2';
      ctx.font = '700 10px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SEALED', 0, 0.5);
      ctx.restore();
    }
  }

  drawFoundMarkers(ctx, scene, timeSec) {
    this.engine.foundOrder.forEach((diffId, idx) => {
      const diff = scene.differences.find((d) => d.id === diffId);
      if (!diff) return;
      const r = Math.max(21, diff.r * 0.92);
      const pulse = 1 + Math.sin(timeSec * 3.2 + idx) * 0.024;

      ctx.save();
      ctx.translate(diff.x, diff.y);
      ctx.scale(pulse, pulse);

      ctx.strokeStyle = 'rgba(10, 15, 24, 0.76)';
      ctx.lineWidth = 7.2;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = diff.uvOnly ? '#e879f9' : '#2dd4bf';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(230, 184, 76, 0.92)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, r - 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const bx = r * 0.72;
      const by = -r * 0.72;
      ctx.fillStyle = '#141b26';
      ctx.beginPath();
      ctx.arc(bx, by, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = diff.uvOnly ? '#e879f9' : '#2dd4bf';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#f7f1e3';
      ctx.font = '700 10.5px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(idx + 1), bx, by + 0.5);
      ctx.restore();
    });
  }

  drawHintSonar(ctx, hint, timeSec) {
    const wave = (timeSec * 1.45) % 1;
    const outerR = 26 + wave * 34;
    const alpha = Math.max(0, 1 - wave);

    ctx.save();
    ctx.translate(hint.x, hint.y);
    ctx.strokeStyle = `rgba(230, 184, 76, ${alpha * 0.9})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, outerR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(230, 184, 76, 0.2)';
    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.rotate(timeSec * 0.8);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3.2;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.arc(0, 0, 30, -0.4, 0.4);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = 'rgba(20, 24, 33, 0.92)';
    ctx.beginPath();
    ctx.roundRect(-24, -54, 48, 18, 5);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = '700 10px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('HINT', 0, -45);
    ctx.restore();
  }

  drawSyncedReticle(ctx, x, y, isPrimary) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = isPrimary ? 'rgba(230, 184, 76, 0.92)' : 'rgba(247, 241, 227, 0.72)';
    ctx.lineWidth = isPrimary ? 1.8 : 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.lineTo(-9, 0);
    ctx.moveTo(9, 0);
    ctx.lineTo(20, 0);
    ctx.moveTo(0, -20);
    ctx.lineTo(0, -9);
    ctx.moveTo(0, 9);
    ctx.lineTo(0, 20);
    ctx.stroke();
    ctx.fillStyle = isPrimary ? '#e6b84c' : '#f7f1e3';
    ctx.beginPath();
    ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawMagnifyingLoupe(ctx, buffer, x, y, isPrimary) {
    const radius = 58;
    const zoom = 2.2;
    const srcSize = (radius * 2) / zoom;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#141821';
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius - 3, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      buffer,
      (x - srcSize / 2) * this.dpr,
      (y - srcSize / 2) * this.dpr,
      srcSize * this.dpr,
      srcSize * this.dpr,
      x - radius,
      y - radius,
      radius * 2,
      radius * 2
    );
    ctx.restore();

    ctx.strokeStyle = isPrimary ? '#e6b84c' : '#cbd5e1';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}
