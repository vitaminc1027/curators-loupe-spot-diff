// Curator's Loupe — main application bootstrap & animation loop.

import { SCENES } from './scenes/index.js';
import { AtelierAudio } from './audio.js';
import { ParticleSystem } from './effects.js';
import { SpotDifferenceEngine } from './engine.js';
import { TwinCanvasRenderer } from './renderer.js';
import { HudController } from './hud.js';
import { InputController } from './input.js';

function bootstrapGame() {
  const leftCanvas = document.getElementById('canvas-left');
  const rightCanvas = document.getElementById('canvas-right');

  const audio = new AtelierAudio();
  const particles = new ParticleSystem();
  const engine = new SpotDifferenceEngine(SCENES, audio, particles);
  const renderer = new TwinCanvasRenderer(leftCanvas, rightCanvas, engine, particles);
  const hud = new HudController(engine, audio);
  const input = new InputController(leftCanvas, rightCanvas, engine, hud, audio);

  const params = new URLSearchParams(window.location.search);
  const shotMode = params.get('shot');
  let frozen = false;

  if (shotMode) {
    frozen = true;
    engine.applyShowcaseState(shotMode);
    if (shotMode === 'gallery-folio') {
      hud.openGallery();
    }
    hud.syncAll();
    renderer.renderFrame(2.4);
  }

  let lastTimestamp = performance.now();
  let elapsedSeconds = frozen ? 2.4 : 0;

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - lastTimestamp) / 1000));
    lastTimestamp = now;

    if (!frozen) {
      elapsedSeconds += dt;
      input.update(dt);
      engine.update(dt, hud.isModalOpen());
      hud.syncClockOnly();
    }

    renderer.renderFrame(elapsedSeconds);
    window.requestAnimationFrame(frame);
  }

  window.requestAnimationFrame(frame);
}

bootstrapGame();
