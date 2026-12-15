// Core state machine for Curator's Loupe: hit detection, streaks, hints, time pressure, and scoring.

const STORAGE_KEY = 'curators-loupe-progress-v1';
const MISS_PENALTY_SECONDS = 5;
const URGENT_THRESHOLD_SECONDS = 25;
const HINT_DURATION_SECONDS = 5.5;

export class SpotDifferenceEngine {
  constructor(scenes, audio, particles) {
    this.scenes = scenes;
    this.audio = audio;
    this.particles = particles;

    this.sceneIndex = 1; // Open directly on Plate II (Midnight Harbor) for immediate visual impact
    this.status = 'playing'; // 'playing' | 'won' | 'lost'
    this.foundOrder = [];
    this.foundSet = new Set();
    this.timeLeft = 95;
    this.timeLimit = 95;
    this.score = 0;
    this.streak = 0;
    this.clicks = 0;
    this.hits = 0;
    this.hintsLeft = 3;
    this.activeHint = null; // { diffId, x, y, remaining }
    this.loupeEnabled = false;
    this.lastLog = 'Compare both plates closely. Click or press Space on either side to mark a difference.';
    this.cursor = { x: 300, y: 270, visible: false, activeSide: 'right' };
    this.progress = this.loadProgress();
    this.listeners = new Set();

    this.loadScene(this.sceneIndex);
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
    return this.currentScene.differences.length - this.foundSet.size;
  }

  get accuracy() {
    if (this.clicks === 0) return 100;
    return Math.round((this.hits / this.clicks) * 100);
  }

  get isUrgent() {
    return this.status === 'playing' && this.timeLeft <= URGENT_THRESHOLD_SECONDS;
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
      // Sandboxed storage is optional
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
    this.particles.clear();
    this.lastLog = `${scene.roman}: ${scene.title} — Find all ${scene.differences.length} differences before time runs out.`;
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
    this.lastLog = this.loupeEnabled
      ? '2.2× Brass Magnifying Loupe active — inspect fine brushwork on both plates.'
      : 'Brass Magnifying Loupe stowed.';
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

    // Ignore clicks on an already-discovered difference so players are not penalized twice
    for (const diff of scene.differences) {
      if (this.foundSet.has(diff.id)) {
        const dist = Math.hypot(x - diff.x, y - diff.y);
        if (dist <= diff.r + 6) {
          this.lastLog = `Already catalogued: ${diff.label}.`;
          this.emit();
          return;
        }
      }
    }

    this.clicks += 1;

    let matched = null;
    let bestDist = Infinity;
    for (const diff of scene.differences) {
      if (this.foundSet.has(diff.id)) continue;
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

      const speedBonus = Math.round((this.timeLeft / this.timeLimit) * 120);
      const earned = (200 + speedBonus) * Math.min(this.streak, 5);
      this.score += earned;

      if (this.activeHint && this.activeHint.diffId === matched.id) {
        this.activeHint = null;
      }

      if (this.streak > 0 && this.streak % 3 === 0 && this.hintsLeft < 3) {
        this.hintsLeft += 1;
        this.lastLog = `Found: ${matched.label} (+${earned}) · 3-streak recharged 1 Hint!`;
      } else {
        this.lastLog = `Found (${this.foundSet.size}/${scene.differences.length}): ${matched.label} (+${earned})`;
      }

      this.particles.spawnFoundBurst(matched.x, matched.y, earned, this.streak);
      this.audio.playFound(this.streak);

      if (this.remainingCount === 0) {
        this.completePlate();
      }
      this.emit();
    } else {
      this.streak = 0;
      this.timeLeft = Math.max(0, this.timeLeft - MISS_PENALTY_SECONDS);
      this.particles.spawnMiss(x, y, MISS_PENALTY_SECONDS);
      this.audio.playMiss();
      this.lastLog = `No discrepancy there — -${MISS_PENALTY_SECONDS}s time penalty, streak reset.`;

      if (this.timeLeft <= 0) {
        this.status = 'lost';
        this.lastLog = 'The exhibition bell rang before every forgery was marked.';
      }
      this.emit();
    }
  }

  requestHint() {
    if (this.status !== 'playing') return;
    if (this.hintsLeft <= 0) {
      this.lastLog = 'No hint charges left. Chain a 3-find streak to recharge one.';
      this.emit();
      return;
    }
    if (this.activeHint && this.activeHint.remaining > 1.0) {
      this.lastLog = 'Compass sonar is already highlighting an unfound discrepancy.';
      this.emit();
      return;
    }

    const unfound = this.currentScene.differences.filter((d) => !this.foundSet.has(d.id));
    if (unfound.length === 0) return;

    const target = unfound[0];
    this.hintsLeft -= 1;
    this.activeHint = {
      diffId: target.id,
      x: target.x,
      y: target.y,
      remaining: HINT_DURATION_SECONDS,
    };
    this.audio.playHint();
    this.lastLog = `Compass sonar locked near an unfound detail (${this.hintsLeft} hints remaining).`;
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
      foundCount: this.currentScene.differences.length,
    };
    this.saveProgress();
    this.audio.playVictory();
    this.lastLog = `Plate cleared! +${timeBonus} time bonus · ${stars}★ Curator Seal earned.`;
  }

  computeStars() {
    if (this.status !== 'won') return 0;
    if (this.accuracy >= 88 && this.timeLeft >= this.timeLimit * 0.3) return 3;
    if (this.accuracy >= 70 && this.timeLeft >= this.timeLimit * 0.12) return 2;
    return 1;
  }

  getTotalFoundAcrossFolio() {
    let total = 0;
    for (const s of this.scenes) {
      if (this.progress[s.id]?.cleared) {
        total += s.differences.length;
      } else if (s.id === this.currentScene.id) {
        total += this.foundSet.size;
      }
    }
    return total;
  }

  update(dt, frozen = false) {
    this.particles.update(dt);
    if (frozen || this.status !== 'playing') return;

    this.timeLeft = Math.max(0, this.timeLeft - dt);
    if (this.activeHint) {
      this.activeHint.remaining -= dt;
      if (this.activeHint.remaining <= 0) {
        this.activeHint = null;
      }
    }

    if (this.isUrgent) {
      this.audio.playUrgentTick(this.timeLeft);
    }

    if (this.timeLeft <= 0) {
      this.status = 'lost';
      this.lastLog = 'Time expired! Review the remaining marks or retry this plate.';
      this.emit();
    }
  }

  // Deterministic live-state presets used for real browser playtesting & screenshot verification
  applyShowcaseState(presetName) {
    if (presetName === 'cover-harbor') {
      this.loadScene(1); // Plate II: Midnight Harbor
      const picks = [0, 2, 5];
      picks.forEach((idx, i) => {
        const d = this.currentScene.differences[idx];
        this.foundSet.add(d.id);
        this.foundOrder.push(d.id);
        this.hits += 1;
        this.clicks += 1;
        this.streak = i + 1;
      });
      this.score = 1680;
      this.timeLeft = 68;
      this.hintsLeft = 3;
      this.loupeEnabled = false;
      this.cursor = { x: 422, y: 246, visible: true, activeSide: 'right' };
      const last = this.currentScene.differences[5];
      this.particles.spawnFoundBurst(last.x, last.y, 780, 3);
      this.particles.update(0.14);
      this.lastLog = `Found (3/8): ${last.label} (+780) · 5 subtle discrepancies remain.`;
      this.emit();
      return;
    }

    if (presetName === 'hint-conservatory') {
      this.loadScene(0); // Plate I: Sunlit Conservatory
      [0, 1, 3, 5].forEach((idx) => {
        const d = this.currentScene.differences[idx];
        this.foundSet.add(d.id);
        this.foundOrder.push(d.id);
        this.hits += 1;
        this.clicks += 1;
      });
      this.streak = 4;
      this.score = 2140;
      this.timeLeft = 54;
      this.hintsLeft = 2;
      const hintDiff = this.currentScene.differences[2]; // Butterfly specimen frame
      const loupeDiff = this.currentScene.differences[4]; // Brass watering can
      this.activeHint = { diffId: hintDiff.id, x: hintDiff.x, y: hintDiff.y, remaining: 4.2 };
      this.loupeEnabled = true;
      this.cursor = { x: loupeDiff.x + 6, y: loupeDiff.y + 4, visible: true, activeSide: 'right' };
      this.lastLog = 'Compass sonar active & 2.2× Brass Loupe engaged — 3 differences remain.';
      this.emit();
      return;
    }

    if (presetName === 'pressure-observatory') {
      this.loadScene(4); // Plate V: Celestial Observatory
      [0, 1, 2, 4, 6, 8, 9].forEach((idx) => {
        const d = this.currentScene.differences[idx];
        this.foundSet.add(d.id);
        this.foundOrder.push(d.id);
        this.hits += 1;
        this.clicks += 1;
      });
      this.clicks += 1;
      this.streak = 0;
      this.score = 3920;
      this.timeLeft = 14;
      this.hintsLeft = 1;
      this.loupeEnabled = false;
      this.cursor = { x: 256, y: 184, visible: true, activeSide: 'left' };
      this.particles.spawnMiss(348, 392, MISS_PENALTY_SECONDS);
      this.particles.update(0.12);
      this.lastLog = 'Urgent: 14 seconds left! -5s miss penalty · 4 discrepancies still unfound.';
      this.emit();
      return;
    }

    if (presetName === 'gallery-folio') {
      this.progress['conservatory'] = { cleared: true, bestScore: 3120, stars: 3, foundCount: 7 };
      this.progress['harbor'] = { cleared: true, bestScore: 3480, stars: 3, foundCount: 8 };
      this.progress['clockmaker'] = { cleared: true, bestScore: 2890, stars: 2, foundCount: 9 };
      this.loadScene(3);
      this.emit();
    }
  }
}
