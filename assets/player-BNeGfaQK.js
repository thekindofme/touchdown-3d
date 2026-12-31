// Runs on the browser's audio thread. Asks the workers for sound directly, so a page busy drawing can't starve it. No imports: it loads as its own file.
const HOP = 4096, AHEAD = 0.34, MOST = 0.8, LEAD = 0.45, PATIENCE = 2.5;   // samples in a piece; seconds kept ready, and the most a slow machine may need; seconds a new place gets to prepare, and the longest wait for it

registerProcessor('touchdown-sound', class extends AudioWorkletProcessor {
  constructor() {
    super();
    this.voices = []; this.holes = 0; this.ahead = AHEAD;
    this.port.onmessage = ({ data }) => {
      if (data.voice !== undefined) {
        const v = this.voices[data.voice] = { index: data.voice, port: data.port, queue: [], used: 0, asked: 0, run: 0, live: false, gain: 0, slope: 0 };
        v.port.onmessage = ({ data: piece }) => {
          if (piece.run !== v.run) return;            // from before the last cut
          v.asked--;
          v.queue.push(piece);
          this.port.postMessage({ made: { t: piece.t, at: currentTime + this.held(v) / sampleRate }, voice: v.index, holes: this.holes });
        };
      } else {
        const v = this.voices[data.go];
        Object.assign(v, { queue: [], used: 0, asked: 0, run: v.run + 1, live: true, waiting: true, from: currentFrame + Math.round((data.first ? 0.1 : LEAD) * sampleRate), fade: data.fade, gain: 0, slope: 0, dry: false });
      }
    };
  }
  held(v) { return v.queue.length * HOP - v.used; }
  process(_, [out]) {
    const n = out[0].length;
    for (const v of this.voices) {
      if (!v?.live) continue;
      const early = v.waiting ? Math.max(0, v.from - currentFrame) : 0;
      while (early + this.held(v) + v.asked * HOP < early + this.ahead * sampleRate) {
        v.port.postMessage({ run: v.run, starts: currentTime + (early + this.held(v) + v.asked * HOP) / sampleRate }); v.asked++;
      }
      if (v.waiting) {
        if (early) continue;
        const slow = currentFrame > v.from + PATIENCE * sampleRate;
        if (v.queue.length < (slow ? 1 : this.ahead * sampleRate / HOP - 1)) continue;
        // The new place is ready. Straight-line fades: the two together can never pass the limiter's ceiling.
        v.waiting = false; v.slope = 1 / (v.fade * sampleRate);
        for (const o of this.voices) if (o !== v && o?.live) o.slope = -v.slope;
      }
      for (let i = 0; i < n; i++) {
        v.gain = Math.min(1, Math.max(0, v.gain + v.slope));
        const p = v.queue[0];
        if (!p) { if (!v.dry) { v.dry = true; this.holes++; this.ahead = Math.min(MOST, this.ahead + HOP / sampleRate); } break; }
        v.dry = false;
        out[0][i] += p.L[v.used] * v.gain; if (out[1]) out[1][i] += p.R[v.used] * v.gain;
        if (++v.used === HOP) { v.used = 0; v.queue.shift(); }
      }
      if (v.slope > 0 && v.gain === 1) { v.slope = 0; this.port.postMessage({ crossed: v.index }); }
      if (v.slope < 0 && v.gain === 0) { v.live = false; v.queue = []; v.asked = 0; v.run++; }
    }
    return true;
  }
});
