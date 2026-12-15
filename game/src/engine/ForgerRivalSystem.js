// Rival Master Forger wax-seal pressure & Double-or-Nothing Wager system.

export class ForgerRivalSystem {
  constructor() {
    this.cycleSeconds = 22;
    this.progress = 0; // 0..1 wax seal fill
    this.sealedIds = new Set();
    this.wagerActive = false;
    this.freezeSeconds = 0;
  }

  reset(cycleSeconds = 22) {
    this.cycleSeconds = cycleSeconds;
    this.progress = 0;
    this.sealedIds = new Set();
    this.wagerActive = false;
    this.freezeSeconds = 0;
  }

  toggleWager() {
    this.wagerActive = !this.wagerActive;
    return this.wagerActive;
  }

  onPlayerFind(streak) {
    // Spotting a difference pushes the rival Forger back
    this.progress = Math.max(0, this.progress - 0.34);
    if (streak > 0 && streak % 3 === 0) {
      this.freezeSeconds = 6;
    }
  }

  onPlayerMiss() {
    // Wrong clicks feed the Forger's wax seal
    this.progress = Math.min(0.98, this.progress + 0.22);
  }

  update(dt, unfoundDifferences) {
    if (unfoundDifferences.length <= 1) return null;
    if (this.freezeSeconds > 0) {
      this.freezeSeconds = Math.max(0, this.freezeSeconds - dt);
      return null;
    }
    this.progress += dt / this.cycleSeconds;
    if (this.progress >= 1) {
      this.progress = 0;
      const target = unfoundDifferences.find((d) => !this.sealedIds.has(d.id));
      if (target) {
        this.sealedIds.add(target.id);
        return target;
      }
    }
    return null;
  }

  getThreatPercent() {
    return Math.round(Math.max(0, Math.min(100, this.progress * 100)));
  }
}
