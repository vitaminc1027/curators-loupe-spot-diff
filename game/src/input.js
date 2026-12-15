// Unified mouse pointer and keyboard controller (Arrows/WASD, Space/Enter, H, L, M, R, Esc).

import { SCENE_W, SCENE_H } from './renderer.js';

export class InputController {
  constructor(leftCanvas, rightCanvas, engine, hud, audio) {
    this.leftCanvas = leftCanvas;
    this.rightCanvas = rightCanvas;
    this.engine = engine;
    this.hud = hud;
    this.audio = audio;
    this.keys = new Set();
    this.bindEvents();
  }

  canvasPoint(canvas, event) {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * SCENE_W;
    const y = ((event.clientY - rect.top) / rect.height) * SCENE_H;
    return { x, y };
  }

  bindEvents() {
    const attachCanvas = (canvas, side) => {
      canvas.addEventListener('pointermove', (e) => {
        if (this.hud.isModalOpen()) return;
        const pt = this.canvasPoint(canvas, e);
        this.engine.setCursor(pt.x, pt.y, side, true);
      });

      canvas.addEventListener('pointerleave', () => {
        if (this.keys.size === 0) {
          this.engine.cursor.visible = false;
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || this.hud.isModalOpen()) return;
        const pt = this.canvasPoint(canvas, e);
        this.engine.setCursor(pt.x, pt.y, side, true);
        this.engine.inspectAt(pt.x, pt.y);
      });
    };

    attachCanvas(this.leftCanvas, 'left');
    attachCanvas(this.rightCanvas, 'right');

    window.addEventListener('keydown', (e) => {
      const key = e.key.toLowerCase();
      if (key === 'escape') {
        e.preventDefault();
        this.hud.toggleGallery();
        return;
      }

      if (this.hud.isModalOpen()) {
        if (key === 'enter' && this.engine.status === 'won') {
          this.hud.hideResult();
          this.engine.nextScene();
        }
        return;
      }

      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
        e.preventDefault();
        this.keys.add(key);
        this.engine.cursor.visible = true;
        return;
      }

      if (key === ' ' || key === 'enter') {
        e.preventDefault();
        this.engine.cursor.visible = true;
        this.engine.inspectAt(this.engine.cursor.x, this.engine.cursor.y);
      } else if (key === 'h') {
        e.preventDefault();
        this.engine.requestHint();
      } else if (key === 'l') {
        e.preventDefault();
        this.engine.toggleLoupe();
      } else if (key === 'u') {
        e.preventDefault();
        this.engine.toggleUv();
      } else if (key === 'x') {
        e.preventDefault();
        this.engine.toggleWager();
      } else if (key === 'r') {
        e.preventDefault();
        this.engine.restartScene();
      } else if (key === 'm') {
        e.preventDefault();
        const enabled = this.audio.toggle();
        this.hud.updateAudioButton(enabled);
      } else if (key >= '1' && key <= '5') {
        this.engine.loadScene(Number(key) - 1);
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.key.toLowerCase());
    });
  }

  update(dt) {
    if (this.keys.size === 0 || this.hud.isModalOpen()) return;
    const speed = 260;
    let dx = 0;
    let dy = 0;
    if (this.keys.has('arrowleft') || this.keys.has('a')) dx -= 1;
    if (this.keys.has('arrowright') || this.keys.has('d')) dx += 1;
    if (this.keys.has('arrowup') || this.keys.has('w')) dy -= 1;
    if (this.keys.has('arrowdown') || this.keys.has('s')) dy += 1;
    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      this.engine.setCursor(
        this.engine.cursor.x + (dx / len) * speed * dt,
        this.engine.cursor.y + (dy / len) * speed * dt,
        this.engine.cursor.activeSide,
        true
      );
    }
  }
}
