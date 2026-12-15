// DOM HUD, Forger wax-seal threat meter, 12-Plate Exhibition Atlas & 8-Class Detective Codex.

import { SCENE_W, SCENE_H } from './renderer.js';
import { LIE_CLASSES } from './engine/DifferenceCodex.js';

function formatClock(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export class HudController {
  constructor(engine, audio) {
    this.engine = engine;
    this.audio = audio;

    this.shell = document.getElementById('atelier-app');
    this.plateRoman = document.getElementById('plate-roman');
    this.plateName = document.getElementById('plate-name');
    this.plateTier = document.getElementById('plate-tier');
    this.remainingCount = document.getElementById('remaining-count');
    this.timerReadout = document.getElementById('timer-readout');
    this.timerBar = document.getElementById('timer-bar');
    this.forgerReadout = document.getElementById('forger-readout');
    this.forgerBar = document.getElementById('forger-bar');
    this.scoreReadout = document.getElementById('score-readout');
    this.streakPill = document.getElementById('streak-pill');
    this.hintCharges = document.getElementById('hint-charges');
    this.btnHint = document.getElementById('btn-hint');
    this.btnUv = document.getElementById('btn-uv');
    this.btnLoupe = document.getElementById('btn-loupe');
    this.btnWager = document.getElementById('btn-wager');
    this.btnAudio = document.getElementById('btn-audio');
    this.audioIcon = document.getElementById('audio-icon');
    this.btnRestart = document.getElementById('btn-restart');
    this.btnGallery = document.getElementById('btn-gallery');
    this.pipsContainer = document.getElementById('difference-pips');
    this.progressSummary = document.getElementById('progress-summary');
    this.discoveryLog = document.getElementById('discovery-log');

    this.galleryOverlay = document.getElementById('gallery-overlay');
    this.galleryGrid = document.getElementById('gallery-grid');
    this.codexStrip = document.getElementById('codex-strip');
    this.folioProgress = document.getElementById('folio-progress');
    this.btnCloseGallery = document.getElementById('btn-close-gallery');

    this.resultOverlay = document.getElementById('result-overlay');
    this.resultSeal = document.getElementById('result-seal');
    this.resultTitle = document.getElementById('result-title');
    this.resultCaption = document.getElementById('result-caption');
    this.statFound = document.getElementById('stat-found');
    this.statTime = document.getElementById('stat-time');
    this.statAccuracy = document.getElementById('stat-accuracy');
    this.statScore = document.getElementById('stat-score');
    this.btnResultReplay = document.getElementById('btn-result-replay');
    this.btnResultGallery = document.getElementById('btn-result-gallery');
    this.btnResultNext = document.getElementById('btn-result-next');

    this.bindButtons();
    this.engine.subscribe(() => this.syncAll());
    this.syncAll();
  }

  bindButtons() {
    this.btnHint.addEventListener('click', () => this.engine.requestHint());
    this.btnUv.addEventListener('click', () => this.engine.toggleUv());
    this.btnLoupe.addEventListener('click', () => this.engine.toggleLoupe());
    this.btnWager.addEventListener('click', () => this.engine.toggleWager());
    this.btnRestart.addEventListener('click', () => {
      this.hideResult();
      this.engine.restartScene();
    });
    this.btnAudio.addEventListener('click', () => {
      const enabled = this.audio.toggle();
      this.updateAudioButton(enabled);
    });
    this.btnGallery.addEventListener('click', () => this.openGallery());
    this.btnCloseGallery.addEventListener('click', () => this.closeGallery());
    this.btnResultReplay.addEventListener('click', () => {
      this.hideResult();
      this.engine.restartScene();
    });
    this.btnResultGallery.addEventListener('click', () => {
      this.hideResult();
      this.openGallery();
    });
    this.btnResultNext.addEventListener('click', () => {
      this.hideResult();
      this.engine.nextScene();
    });
  }

  isModalOpen() {
    return (
      !this.galleryOverlay.classList.contains('hidden') ||
      !this.resultOverlay.classList.contains('hidden')
    );
  }

  updateAudioButton(enabled) {
    this.btnAudio.setAttribute('aria-pressed', String(enabled));
    this.audioIcon.textContent = enabled ? '♪' : '×';
  }

  openGallery() {
    this.buildGalleryCards();
    this.galleryOverlay.classList.remove('hidden');
  }

  closeGallery() {
    this.galleryOverlay.classList.add('hidden');
  }

  toggleGallery() {
    if (this.galleryOverlay.classList.contains('hidden')) this.openGallery();
    else this.closeGallery();
  }

  hideResult() {
    this.resultOverlay.classList.add('hidden');
  }

  buildGalleryCards() {
    const totalDiffs = this.engine.scenes.reduce((sum, s) => sum + s.differences.length, 0);
    const totalFound = this.engine.getTotalFoundAcrossFolio();
    this.folioProgress.textContent = `${totalFound} / ${totalDiffs} Lies · ${this.engine.codex.getUnlockedKinds()}/8 Classes`;

    this.galleryGrid.innerHTML = '';
    this.engine.scenes.forEach((scene, idx) => {
      const record = this.engine.progress[scene.id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'gallery-card' + (idx === this.engine.sceneIndex ? ' is-active' : '');

      const thumb = document.createElement('canvas');
      thumb.className = 'gallery-thumb';
      thumb.width = 240;
      thumb.height = 132;
      const tctx = thumb.getContext('2d');
      tctx.save();
      tctx.scale(240 / SCENE_W, 216 / SCENE_H);
      scene.render(tctx, false, 1.5, false);
      tctx.restore();

      const meta = document.createElement('div');
      meta.className = 'gallery-meta';
      const stars = record?.stars ?? 0;
      const starText = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      const statusText = record?.cleared
        ? `Best ${record.bestScore.toLocaleString()}`
        : `${scene.differences.length} lies`;

      meta.innerHTML = `
        <div class="gallery-plate-top">
          <span>${scene.roman}</span>
          <span>${scene.tier}</span>
        </div>
        <div class="gallery-card-title">${scene.title}</div>
        <div class="gallery-card-foot">
          <span>${statusText}</span>
          <span class="gallery-stars">${starText}</span>
        </div>
      `;

      card.appendChild(thumb);
      card.appendChild(meta);
      card.addEventListener('click', () => {
        this.closeGallery();
        this.hideResult();
        this.engine.loadScene(idx);
      });
      this.galleryGrid.appendChild(card);
    });

    // 8-Class Detective Codex strip
    this.codexStrip.innerHTML = LIE_CLASSES.map((c) => {
      const n = this.engine.codex.counts[c.id] || 0;
      return `<span class="codex-pill ${n > 0 ? 'is-seen' : ''}" style="--pill-accent:${c.color}"><b>${c.badge}</b> ${c.name} <em>${n}</em></span>`;
    }).join('');
  }

  syncClockOnly() {
    this.timerReadout.textContent = formatClock(this.engine.timeLeft);
    const pct = Math.max(0, Math.min(100, (this.engine.timeLeft / this.engine.timeLimit) * 100));
    this.timerBar.style.width = `${pct.toFixed(1)}%`;

    const threat = this.engine.forger.getThreatPercent();
    this.forgerReadout.textContent = this.engine.forger.freezeSeconds > 0 ? 'FROZEN' : `${threat}%`;
    this.forgerBar.style.width = `${threat}%`;
    this.shell.classList.toggle('is-urgent', this.engine.isUrgent);
  }

  syncAll() {
    const scene = this.engine.currentScene;
    const total = scene.differences.length;
    const found = this.engine.foundSet.size;
    const sealed = this.engine.forger.sealedIds.size;
    const left = Math.max(0, total - found - sealed);

    this.plateRoman.textContent = scene.roman;
    this.plateName.textContent = scene.title;
    this.plateTier.textContent = scene.tier;
    this.remainingCount.textContent = String(left);
    this.scoreReadout.textContent = this.engine.score.toLocaleString();
    this.streakPill.textContent = `×${Math.max(1, this.engine.streak)} · ${this.engine.accuracy}%`;
    this.hintCharges.textContent = String(this.engine.hintsLeft);
    this.btnHint.disabled = this.engine.hintsLeft <= 0 || this.engine.status !== 'playing';
    this.btnUv.setAttribute('aria-pressed', String(this.engine.uvEnabled));
    this.btnLoupe.setAttribute('aria-pressed', String(this.engine.loupeEnabled));
    this.btnWager.setAttribute('aria-pressed', String(this.engine.forger.wagerActive));
    this.discoveryLog.textContent = this.engine.lastLog;
    this.progressSummary.textContent = sealed > 0
      ? `${found} found · ${sealed} sealed · ${left} left`
      : `${found} of ${total} found · ${left} remaining`;

    this.pipsContainer.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const pip = document.createElement('span');
      if (i < found) pip.className = 'pip is-found';
      else if (i < found + sealed) pip.className = 'pip is-sealed';
      else pip.className = 'pip';
      this.pipsContainer.appendChild(pip);
    }

    this.syncClockOnly();

    if (this.engine.status === 'won' || this.engine.status === 'lost') {
      const won = this.engine.status === 'won';
      const stars = this.engine.computeStars();
      this.resultSeal.textContent = won ? '★ '.repeat(stars).trim() + ' ☆'.repeat(3 - stars) : '⌛';
      this.resultTitle.textContent = won ? 'Forgery Authenticated' : 'Exhibition Bell Rang';
      this.resultCaption.textContent = won
        ? `Catalogued ${found}/${total} lies on ${scene.roman} (${sealed} lost to Forger).`
        : `Spotted ${found} of ${total} lies before the bell.`;
      this.statFound.textContent = `${found} / ${total}`;
      this.statTime.textContent = formatClock(this.engine.timeLeft);
      this.statAccuracy.textContent = `${this.engine.accuracy}%`;
      this.statScore.textContent = this.engine.score.toLocaleString();
      this.btnResultNext.style.display = won ? 'inline-flex' : 'none';
      this.resultOverlay.classList.remove('hidden');
    } else {
      this.resultOverlay.classList.add('hidden');
    }
  }
}
