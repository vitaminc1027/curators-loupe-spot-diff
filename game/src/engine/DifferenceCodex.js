// Detective Codex: tracks the 8 distinct Forgery Lie Classes across all 12 plates.

export const LIE_CLASSES = [
  { id: 'hue', name: 'Hue Shift', badge: '◈', color: '#f59e0b' },
  { id: 'prop', name: 'Missing Prop', badge: '✦', color: '#38bdf8' },
  { id: 'pose', name: 'Pose Flip', badge: '⇄', color: '#34d399' },
  { id: 'clock', name: 'Clock Time', badge: '◷', color: '#fbbf24' },
  { id: 'reflect', name: 'Reflection', badge: '≈', color: '#60a5fa' },
  { id: 'count', name: 'Count Swap', badge: '⋮', color: '#fb7185' },
  { id: 'light', name: 'Light State', badge: '☀', color: '#fde047' },
  { id: 'uv', name: 'UV Varnish', badge: '◎', color: '#e879f9' },
];

export class DifferenceCodex {
  constructor() {
    this.counts = Object.fromEntries(LIE_CLASSES.map((c) => [c.id, 0]));
  }

  record(kind) {
    if (kind in this.counts) this.counts[kind] += 1;
  }

  seedShowcaseCounts() {
    this.counts = { hue: 8, prop: 9, pose: 6, clock: 4, reflect: 5, count: 6, light: 7, uv: 5 };
  }

  getUnlockedKinds() {
    return LIE_CLASSES.filter((c) => this.counts[c.id] > 0).length;
  }
}
