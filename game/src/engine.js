// Core state machine for Vermilion Loupe: hit detection, UV Blacklight mode,
// Rival Forger wax-seal pressure, Double-or-Nothing Wager, and 8-class Codex.

import { ForgerRivalSystem } from './engine/ForgerRivalSystem.js';
import { DifferenceCodex } from './engine/DifferenceCodex.js';

const STORAGE_KEY = 'vermilion-loupe-progress-v2';
const MISS_PENALTY_SECONDS = 5;
const URGENT_THRESHOLD_SECONDS = 25;
const HINT_DURATION_SECONDS = 5.5;

export class SpotDifferenceEngine {
  constructor(scenes, audio, particles) {
    this.scenes = scenes;
    this.audio = audio;
    this.particles = particles;
    this.forger = new ForgerRivalSystem();
    this.codex = new DifferenceCodex();

    this.sceneIndex = 0;
    this.status = 'playing';
    this.foundOrder = [];
    this.foundSet = new Set();
    this.timeLeft = 95;
    this.timeLimit = 95;
    this.score = 0;
    this.streak = 0;
    this.clicks = 0;
    this.hits = 0;
    this.hintsLeft = 3;
    this.activeHint = null;
    this.loupeEnabled = false;
    this.uvEnabled = false;
    this.lastLog = 'Inspect both plates. Press U for UV Blacklight, L for 2.2× Loupe, or H for Compass Hint.';
    this.cursor = { x: 300, y: 270, visible: false, activeSide: 'right' };
    this.progress = this.loadProgress();
    this.listeners = new Set();

    this.loadScene(0);
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    for (const fn of this.listeners) fn(this);
  }

  get currentScene() {
    return this.scenes[this.sceneIndex];
  }

  get remainingCount() {
    return this.currentScene.differences.length - this.foundSet.size - this.forger.sealedIds.size;
  }

  get accuracy() {
    if (this.clicks === 0) return 100;
    return Math.round((this.hits / this.clicks) * 100);
  }

  get isUrgent() {
    return this.status === 'playing' && (this.timeLeft <= URGENT_THRESHOLD_SECONDS || this.forger.getThreatPercent() >= 82);
  }

  loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch {
      // Optional in sandboxed environments
    }
  }

  loadScene(index) {
    this.sceneIndex = ((index % this.scenes.length) + this.scenes.length) % this.scenes.length;
    const scene = this.currentScene;
    this.status = 'playing';
    this.foundOrder = [];
    this.foundSet = new Set();
    this.timeLimit = scene.timeLimit;
    this.timeLeft = scene.timeLimit;
    this.score = 0;
    this.streak = 0;
    this.clicks = 0;
    this.hits = 0;
    this.hintsLeft = 3;
    this.activeHint = null;
    this.forger.reset(scene.tier === 'Grandmaster' ? 18 : scene.tier === 'Curator' ? 20 : 22);
    this.particles.clear();
    this.lastLog = `${scene.roman}: ${scene.title} — Beat the Rival Forger to all ${scene.differences.length} lies (1 requires UV Blacklight U).`;
    this.emit();
  }

  restartScene() {
    this.loadScene(this.sceneIndex);
  }

  nextScene() {
    this.loadScene((this.sceneIndex + 1) % this.scenes.length);
  }

  toggleLoupe() {
    this.loupeEnabled = !this.loupeEnabled;
    if (this.loupeEnabled) this.uvEnabled = false;
    this.lastLog = this.loupeEnabled
      ? '2.2× Brass Loupe engaged — inspect micro-brushwork on both plates.'
      : 'Brass Loupe stowed.';
    this.emit();
  }

  toggleUv() {
    this.uvEnabled = !this.uvEnabled;
    if (this.uvEnabled) this.loupeEnabled = false;
    this.lastLog = this.uvEnabled
      ? '365nm UV Blacklight active — sweep both plates to reveal invisible varnish forgeries!'
      : 'UV Blacklight switched off.';
    this.emit();
  }

  toggleWager() {
    if (this.status !== 'playing') return;
    const on = this.forger.toggleWager();
    this.lastLog = on
      ? 'Double-or-Nothing Wager ARMED (×2 points, -10s on miss)!'
      : 'Wager disarmed — standard scoring restored.';
    this.emit();
  }

  setCursor(x, y, side, visible = true) {
    this.cursor.x = Math.max(0, Math.min(600, x));
    this.cursor.y = Math.max(0, Math.min(540, y));
    if (side) this.cursor.activeSide = side;
    this.cursor.visible = visible;
  }

  inspectAt(x, y) {
    if (this.status !== 'playing') return;
    const scene = this.currentScene;

    for (const diff of scene.differences) {
      if (this.foundSet.has(diff.id) || this.forger.sealedIds.has(diff.id)) {
        if (Math.hypot(x - diff.x, y - diff.y) <= diff.r + 6) {
          this.lastLog = this.forger.sealedIds.has(diff.id)
            ? `Sealed by the Rival Forger: ${diff.label}.`
            : `Already catalogued: ${diff.label}.`;
          this.emit();
          return;
        }
      }
    }

    this.clicks += 1;
    let matched = null;
    let bestDist = Infinity;
    for (const diff of scene.differences) {
      if (this.foundSet.has(diff.id) || this.forger.sealedIds.has(diff.id)) continue;
      if (diff.uvOnly && !this.uvEnabled) continue;
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist <= diff.r + 8 && dist < bestDist) {
        bestDist = dist;
        matched = diff;
      }
    }

    if (matched) {
      this.hits += 1;
      this.streak += 1;
      this.foundSet.add(matched.id);
      this.foundOrder.push(matched.id);
      this.codex.record(matched.kind);
      this.forger.onPlayerFind(this.streak);

      const wagerMult = this.forger.wagerActive ? 2 : 1;
      const speedBonus = Math.round((this.timeLeft / this.timeLimit) * 120);
      const earned = (200 + speedBonus) * Math.min(this.streak, 5) * wagerMult;
      this.score += earned;

      if (this.activeHint && this.activeHint.diffId === matched.id) {
        this.activeHint = null;
      }
      if (this.streak > 0 && this.streak % 3 === 0 && this.hintsLeft < 3) {
        this.hintsLeft += 1;
        this.lastLog = `Found: ${matched.label} (+${earned}) · Forger frozen 6s & +1 Hint!`;
      } else {
        this.lastLog = `Found (${this.foundSet.size}/${scene.differences.length}): ${matched.label} (+${earned})`;
      }

      this.particles.spawnFoundBurst(matched.x, matched.y, earned, this.streak);
      this.audio.playFound(this.streak);

      if (this.remainingCount <= 0) {
        this.completePlate();
      }
      this.emit();
    } else {
      this.streak = 0;
      const penalty = this.forger.wagerActive ? MISS_PENALTY_SECONDS * 2 : MISS_PENALTY_SECONDS;
      this.timeLeft = Math.max(0, this.timeLeft - penalty);
      this.forger.onPlayerMiss();
      this.particles.spawnMiss(x, y, penalty);
      this.audio.playMiss();
      this.lastLog = `Miss! -${penalty}s penalty & Forger wax seal surged to ${this.forger.getThreatPercent()}%.`;

      if (this.timeLeft <= 0) {
        this.status = 'lost';
        this.lastLog = 'The exhibition bell rang before every forgery was authenticated.';
      }
      this.emit();
    }
  }

  requestHint() {
    if (this.status !== 'playing' || this.hintsLeft <= 0) return;
    if (this.activeHint && this.activeHint.remaining > 1.0) return;

    const unfound = this.currentScene.differences.filter(
      (d) => !this.foundSet.has(d.id) && !this.forger.sealedIds.has(d.id)
    );
    if (unfound.length === 0) return;

    const target = unfound[0];
    this.hintsLeft -= 1;
    this.activeHint = { diffId: target.id, x: target.x, y: target.y, remaining: HINT_DURATION_SECONDS };
    this.audio.playHint();
    this.lastLog = target.uvOnly
      ? 'Compass sonar locked on an invisible UV varnish lie — press U for UV Blacklight!'
      : `Compass sonar locked near an unfound lie (${this.hintsLeft} hints left).`;
    this.emit();
  }

  completePlate() {
    this.status = 'won';
    const timeBonus = Math.round(this.timeLeft * 15);
    this.score += timeBonus;
    const stars = this.computeStars();
    const prev = this.progress[this.currentScene.id];
    this.progress[this.currentScene.id] = {
      cleared: true,
      bestScore: Math.max(prev?.bestScore ?? 0, this.score),
      stars: Math.max(prev?.stars ?? 0, stars),
      foundCount: this.foundSet.size,
    };
    this.saveProgress();
    this.audio.playVictory();
    this.lastLog = `Plate cleared! +${timeBonus} time bonus · ${stars}★ Vermilion Seal earned.`;
  }

  computeStars() {
    if (this.status !== 'won') return 0;
    if (this.forger.sealedIds.size === 0 && this.accuracy >= 85) return 3;
    if (this.forger.sealedIds.size <= 1 && this.accuracy >= 68) return 2;
    return 1;
  }

  getTotalFoundAcrossFolio() {
    let total = 0;
    for (const s of this.scenes) {
      if (this.progress[s.id]?.cleared) total += this.progress[s.id].foundCount;
      else if (s.id === this.currentScene.id) total += this.foundSet.size;
    }
    return total;
  }

  update(dt, frozen = false) {
    this.particles.update(dt);
    if (frozen || this.status !== 'playing') return;

    this.timeLeft = Math.max(0, this.timeLeft - dt);
    if (this.activeHint) {
      this.activeHint.remaining -= dt;
      if (this.activeHint.remaining <= 0) this.activeHint = null;
    }

    const unfound = this.currentScene.differences.filter(
      (d) => !this.foundSet.has(d.id) && !this.forger.sealedIds.has(d.id)
    );
    const sealed = this.forger.update(dt, unfound);
    if (sealed) {
      this.audio.playMiss();
      this.lastLog = `The Rival Forger wax-sealed a clue: ${sealed.label}!`;
      if (this.remainingCount <= 0) this.completePlate();
      this.emit();
    }

    if (this.isUrgent) this.audio.playUrgentTick(this.timeLeft);
    if (this.timeLeft <= 0) {
      this.status = 'lost';
      this.lastLog = 'Time expired! Review the Forger seals or retry this plate.';
      this.emit();
    }
  }

  applyShowcaseState(presetName) {
    if (presetName === 'cover-venice') {
      this.loadScene(0); // Plate I: Venetian Canal & Lantern Bookshop
      [0, 3, 7].forEach((idx, i) => {
        const d = this.currentScene.differences[idx];
        this.foundSet.add(d.id);
        this.foundOrder.push(d.id);
        this.codex.record(d.kind);
        this.hits += 1;
        this.clicks += 1;
        this.streak = i + 1;
      });
      this.score = 1920;
      this.timeLeft = 72;
      this.forger.progress = 0.38;
      this.hintsLeft = 3;
      this.uvEnabled = false;
      this.loupeEnabled = false;
      this.cursor = { x: 108, y: 318, visible: true, activeSide: 'right' };
      const last = this.currentScene.differences[7];
      this.particles.spawnFoundBurst(last.x, last.y, 840, 3);
      this.particles.update(0.14);
      this.lastLog = `Found (3/10): ${last.label} (+840) · Forger pushed back! 7 lies remain (1 UV varnish).`;
      this.emit();
      return;
    }

    if (presetName === 'uv-apothecary') {
      this.loadScene(1); // Plate II: Alchemist's Candlelit Apothecary
      [0, 2, 5, 6].forEach((idx) => {
        const d = this.currentScene.differences[idx];
        this.foundSet.add(d.id);
        this.foundOrder.push(d.id);
        this.codex.record(d.kind);
        this.hits += 1;
        this.clicks += 1;
      });
      this.streak = 4;
      this.score = 2640;
      this.timeLeft = 58;
      this.forger.progress = 0.24;
      this.hintsLeft = 2;
      const hintDiff = this.currentScene.differences[3]; // Missing right-shelf flask
      const uvDiff = this.currentScene.differences[8]; // Invisible UV grimoire sigil
      this.activeHint = { diffId: hintDiff.id, x: hintDiff.x, y: hintDiff.y, remaining: 4.1 };
      this.uvEnabled = true;
      this.loupeEnabled = false;
      this.cursor = { x: uvDiff.x, y: uvDiff.y, visible: true, activeSide: 'right' };
      this.lastLog = '365nm UV Blacklight reveals hidden forged sigil on grimoire · Compass sonar active!';
      this.emit();
      return;
    }

    if (presetName === 'pressure-clocktower') {
      this.loadScene(2); // Plate III: Alpine Clocktower & Steam Viaduct
      [0, 1, 2, 4, 5].forEach((idx) => {
        const d = this.currentScene.differences[idx];
        this.foundSet.add(d.id);
        this.foundOrder.push(d.id);
        this.codex.record(d.kind);
        this.hits += 1;
        this.clicks += 1;
      });
      // Rival Forger wax-sealed difference #6 (teacup)
      this.forger.sealedIds.add(this.currentScene.differences[6].id);
      this.forger.progress = 0.88;
      this.forger.wagerActive = true;
      this.clicks += 1;
      this.streak = 0;
      this.score = 4280;
      this.timeLeft = 13;
      this.hintsLeft = 1;
      this.cursor = { x: 422, y: 392, visible: true, activeSide: 'left' };
      this.particles.spawnMiss(346, 336, 10);
      this.particles.update(0.12);
      this.lastLog = 'URGENT: 13s left & Forger Wax Seal at 88%! Wager ×2 armed · 3 lies still unfound.';
      this.emit();
      return;
    }

    if (presetName === 'atlas-codex') {
      this.codex.seedShowcaseCounts();
      const cleared = [
        ['venetian-twilight', 3420, 3, 10],
        ['apothecary-candle', 3680, 3, 9],
        ['alpine-winter', 3150, 2, 8],
        ['celestial-saturn', 3890, 3, 9],
        ['venetian-dawn', 3510, 3, 10],
        ['apothecary-eclipse', 2980, 2, 8],
      ];
      for (const [id, bestScore, stars, foundCount] of cleared) {
        this.progress[id] = { cleared: true, bestScore, stars, foundCount };
      }
      this.loadScene(6);
      this.emit();
    }
  }
}
