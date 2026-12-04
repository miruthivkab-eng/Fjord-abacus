// Synthesized Web Audio sound effects for Fjord Abacus (zero external assets required)
window.FjordAudio = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = "sine", gainVal = 0.08, slideTo = null) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    setMuted(m) {
      muted = Boolean(m);
    },
    isMuted() {
      return muted;
    },
    playSelect() {
      tone(520, 0.06, "triangle", 0.05, 620);
    },
    playSlide(isZeroFriction) {
      if (isZeroFriction) {
        tone(340, 0.16, "sine", 0.07, 740);
      } else {
        tone(220, 0.08, "triangle", 0.08, 170);
      }
    },
    playBump() {
      tone(130, 0.09, "square", 0.05, 75);
    },
    playFrictionFlip(toZero) {
      if (toZero) {
        tone(440, 0.18, "sine", 0.06, 880);
      } else {
        tone(540, 0.18, "triangle", 0.06, 270);
      }
    },
    playColumnMatch() {
      tone(660, 0.12, "sine", 0.07, 880);
    },
    playWin() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        setTimeout(() => tone(n, 0.22, "triangle", 0.08), idx * 70);
      });
    },
    playLose() {
      const notes = [280, 220, 165];
      notes.forEach((n, idx) => {
        setTimeout(() => tone(n, 0.24, "sawtooth", 0.05, n * 0.85), idx * 90);
      });
    }
  };
})();
