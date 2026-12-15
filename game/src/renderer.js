// Twin high-DPI canvas renderer with synced reticle, 2.2x brass magnifying loupe,
// hand-drawn ink discovery rings, and golden compass hint sonar.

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

    // Offscreen buffers for crisp loupe magnification without re-running scene draw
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
    for (let i = 0; i < 420; i++) {
      const x = rand() * 96;
      const y = rand() * 96;
      const bright = rand() > 0.5;
      tctx.fillStyle = bright ? 'rgba(255,248,232,0.03)' : 'rgba(18,22,30,0.035)';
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

    scene.render(bctx, isAltered, timeSec);

    // Subtle archival linen grain + warm vignette border
    const pat = bctx.createPattern(this.grainPattern, 'repeat');
    if (pat) {
      bctx.fillStyle = pat;
      bctx.fillRect(0, 0, SCENE_W, SCENE_H);
    }
    const vig = bctx.createRadialGradient(
      SCENE_W * 0.5,
      SCENE_H * 0.5,
      SCENE_W * 0.34,
      SCENE_W * 0.5,
      SCENE_H * 0.5,
      SCENE_W * 0.68
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(12,14,20,0.22)');
    bctx.fillStyle = vig;
    bctx.fillRect(0, 0, SCENE_W, SCENE_H);
    bctx.restore();

    // Composite onto visible canvas with optional miss-shake
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.drawImage(buffer, shake.dx * this.dpr, shake.dy * this.dpr);

    ctx.setTransform(this.dpr, 0, 0, this.dpr, shake.dx * this.dpr, shake.dy * this.dpr);

    // Draw found difference markers on BOTH plates
    this.drawFoundMarkers(ctx, scene, timeSec);

    // Draw active hint sonar on BOTH plates
    if (this.engine.activeHint) {
      this.drawHintSonar(ctx, this.engine.activeHint, timeSec);
    }

    // Draw particle bursts, miss crosses, and floating callouts on BOTH plates
    this.particles.draw(ctx);

    // Draw synced cursor reticle or 2.2x brass magnifying loupe
    if (this.engine.cursor.visible && this.engine.status === 'playing') {
      if (this.engine.loupeEnabled) {
        this.drawMagnifyingLoupe(ctx, buffer, this.engine.cursor.x, this.engine.cursor.y, side === this.engine.cursor.activeSide);
      } else {
        this.drawSyncedReticle(ctx, this.engine.cursor.x, this.engine.cursor.y, side === this.engine.cursor.activeSide);
      }
    }

    ctx.restore();
  }

  drawFoundMarkers(ctx, scene, timeSec) {
    const order = this.engine.foundOrder;
    order.forEach((diffId, idx) => {
      const diff = scene.differences.find((d) => d.id === diffId);
      if (!diff) return;
      const r = Math.max(22, diff.r * 0.92);
      const pulse = 1 + Math.sin(timeSec * 3.2 + idx) * 0.025;

      ctx.save();
      ctx.translate(diff.x, diff.y);
      ctx.scale(pulse, pulse);

      // Soft dark halo so the emerald/gold ring pops on both bright and dark illustrations
      ctx.strokeStyle = 'rgba(10, 15, 24, 0.72)';
      ctx.lineWidth = 7.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      // Primary verdigris jade ink ring
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      // Inner delicate gilded brass accent ring
      ctx.strokeStyle = 'rgba(230, 184, 76, 0.92)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([7, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, r - 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Numbered curator seal badge at top-right of the ring
      const bx = r * 0.72;
      const by = -r * 0.72;
      ctx.fillStyle = '#141b26';
      ctx.beginPath();
      ctx.arc(bx, by, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#f7f1e3';
      ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(idx + 1), bx, by + 0.5);

      ctx.restore();
    });
  }

  drawHintSonar(ctx, hint, timeSec) {
    const wave = (timeSec * 1.45) % 1;
    const outerR = 26 + wave * 36;
    const alpha = Math.max(0, 1 - wave);

    ctx.save();
    ctx.translate(hint.x, hint.y);

    // Expanding golden sonar ring
    ctx.strokeStyle = `rgba(230, 184, 76, ${alpha * 0.9})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, outerR, 0, Math.PI * 2);
    ctx.stroke();

    // Steady luminous focus halo
    ctx.fillStyle = 'rgba(230, 184, 76, 0.2)';
    ctx.beginPath();
    ctx.arc(0, 0, 38, 0, Math.PI * 2);
    ctx.fill();

    // High-contrast dark backdrop ring + rotating brass compass brackets
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.rotate(timeSec * 0.8);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3.4;
    const arm = 32;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.arc(0, 0, arm, -0.4, 0.4);
      ctx.stroke();
    }
    ctx.restore();

    // Crisp "HINT" pill above sonar ring
    ctx.fillStyle = 'rgba(20, 24, 33, 0.9)';
    ctx.beginPath();
    ctx.roundRect(-24, -56, 48, 18, 5);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = '700 10px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('HINT', 0, -47);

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
    ctx.moveTo(-21, 0);
    ctx.lineTo(-9, 0);
    ctx.moveTo(9, 0);
    ctx.lineTo(21, 0);
    ctx.moveTo(0, -21);
    ctx.lineTo(0, -9);
    ctx.moveTo(0, 9);
    ctx.lineTo(0, 21);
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
    // Drop shadow behind brass lens
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#141821';
    ctx.fill();
    ctx.shadowBlur = 0;

    // Clipped 2.2x magnified interior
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

    // Subtle glass reflection arc
    const glassGrad = ctx.createLinearGradient(x - radius, y - radius, x + radius, y + radius);
    glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
    glassGrad.addColorStop(0.35, 'rgba(255, 255, 255, 0.03)');
    glassGrad.addColorStop(1, 'rgba(0, 0, 0, 0.14)');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    ctx.restore();

    // Brass rim & precision center dot
    ctx.strokeStyle = isPrimary ? '#e6b84c' : '#cbd5e1';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(20, 24, 33, 0.8)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y, radius + 2.2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#e6b84c';
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
