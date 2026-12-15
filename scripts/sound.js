/**
 * ZipCryptY Website — Subtle UI Sound Engine
 * ---------------------------------------------------------------------------
 * - Disabled (muted) by default; enabled only when the visitor turns Sound On.
 * - Pre-renders crisp PCM audio buffers & WAV fallbacks so tones are clearly
 *   audible at normal speaker/headphone volume without OS stream-wakeup clipping.
 * - Throttled to prevent overlapping or repetitive playback while scrolling.
 */
(function () {
  const STORAGE_KEY = "zipcrypt-website-sound-pref";
  const SAMPLE_RATE = 44100;

  let audioCtx = null;
  let enabled = false;
  let lastCueAt = 0;
  let lastSectionCueAt = 0;
  let contextReady = false;

  const wavCache = new Map();
  const bufferCache = new Map();

  function loadInitialPreference() {
    try {
      enabled = window.localStorage.getItem(STORAGE_KEY) === "on";
    } catch {
      enabled = false;
    }
  }

  /**
   * Synthesizes a clean mono Float32 PCM waveform with smooth attack/release
   * (zero clicks, warm harmonic tail, clearly audible gain).
   */
  function renderSamples(spec) {
    const length = Math.floor((spec.durationMs / 1000) * SAMPLE_RATE);
    const samples = new Float32Array(length);
    const attackSamples = Math.max(1, Math.floor(0.006 * SAMPLE_RATE));

    for (let i = 0; i < length; i++) {
      const t = i / SAMPLE_RATE;
      const progress = i / length;

      // Smooth attack & exponential release envelope
      const attackEnv = i < attackSamples ? i / attackSamples : 1;
      const releaseEnv = Math.pow(1 - progress, spec.decayPower || 2.1);
      const env = attackEnv * releaseEnv;

      let value = 0;
      if (spec.notes) {
        // Multi-note chime (e.g., confirmation chime on Sound On)
        for (const n of spec.notes) {
          if (t >= n.startSec) {
            const nt = t - n.startSec;
            const nDur = spec.durationMs / 1000 - n.startSec;
            const nEnv = Math.min(1, nt / 0.006) * Math.pow(Math.max(0, 1 - nt / nDur), 1.8);
            value +=
              (Math.sin(2 * Math.PI * n.freq * nt) * 0.8 +
                Math.sin(2 * Math.PI * n.freq * 2 * nt) * 0.2) *
              nEnv;
          }
        }
      } else {
        const freq =
          spec.freqEnd !== undefined
            ? spec.freq + (spec.freqEnd - spec.freq) * progress
            : spec.freq;
        const fundamental = Math.sin(2 * Math.PI * freq * t);
        const harmonic = Math.sin(2 * Math.PI * freq * 2 * t) * (spec.harmonicMix || 0.18);
        value = (fundamental + harmonic) * env;
      }

      samples[i] = Math.max(-0.95, Math.min(0.95, value * spec.gain));
    }

    return samples;
  }

  /**
   * Encodes Float32 PCM samples into a lightweight 16-bit WAV Blob URL fallback.
   */
  function encodeWavUrl(samples) {
    const numSamples = samples.length;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true); // PCM chunk size
    view.setUint16(20, 1, true); // PCM format
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, SAMPLE_RATE, true);
    view.setUint32(28, SAMPLE_RATE * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, numSamples * 2, true);

    let offset = 44;
    for (let i = 0; i < numSamples; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }

    const blob = new Blob([buffer], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  }

  const CUES = {
    enable: {
      durationMs: 210,
      gain: 0.24,
      notes: [
        { freq: 523.25, startSec: 0 },
        { freq: 783.99, startSec: 0.065 },
      ],
    },
    click: {
      freq: 660,
      freqEnd: 510,
      durationMs: 95,
      gain: 0.2,
      harmonicMix: 0.22,
      decayPower: 2.3,
    },
    step: {
      freq: 620,
      freqEnd: 740,
      durationMs: 120,
      gain: 0.2,
      harmonicMix: 0.2,
      decayPower: 2.0,
    },
    section: {
      freq: 440,
      freqEnd: 465,
      durationMs: 135,
      gain: 0.16,
      harmonicMix: 0.14,
      decayPower: 2.0,
    },
  };

  function getSamplesForCue(name) {
    if (!wavCache.has(name)) {
      const spec = CUES[name];
      const samples = renderSamples(spec);
      wavCache.set(name, { samples, url: encodeWavUrl(samples) });
    }
    return wavCache.get(name);
  }

  function getOrCreateContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtx = new AudioCtx();
    }
    return audioCtx;
  }

  function playViaWavElement(cueName) {
    try {
      const { url } = getSamplesForCue(cueName);
      const audio = new Audio(url);
      audio.volume = 0.85;
      audio.play().catch(() => {});
    } catch {
      // ignore fallback errors
    }
  }

  function playBufferInContext(ctx, cueName, delaySec) {
    const { samples } = getSamplesForCue(cueName);
    let audioBuffer = bufferCache.get(cueName);
    if (!audioBuffer) {
      audioBuffer = ctx.createBuffer(1, samples.length, SAMPLE_RATE);
      audioBuffer.copyToChannel(samples, 0);
      bufferCache.set(cueName, audioBuffer);
    }

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);
    source.start(ctx.currentTime + delaySec);
  }

  function playCue(cueName, minCooldownMs = 90) {
    if (!enabled) return;
    const nowMs = performance.now();
    if (nowMs - lastCueAt < minCooldownMs) return;
    lastCueAt = nowMs;

    const ctx = getOrCreateContext();
    if (!ctx) {
      playViaWavElement(cueName);
      return;
    }

    if (ctx.state === "running" && contextReady) {
      playBufferInContext(ctx, cueName, 0.004);
      return;
    }

    // Resume suspended context and allow brief WASAPI stream stabilization
    ctx
      .resume()
      .then(() => {
        if (!enabled) return;
        const justUnlocked = !contextReady;
        contextReady = true;
        if (ctx.state === "running") {
          setTimeout(() => {
            if (enabled && ctx.state === "running") {
              playBufferInContext(ctx, cueName, 0.01);
            }
          }, justUnlocked ? 25 : 0);
        } else {
          playViaWavElement(cueName);
        }
      })
      .catch(() => {
        playViaWavElement(cueName);
      });
  }

  function attachGestureUnlock() {
    const events = ["pointerdown", "keydown", "touchstart", "click"];
    const onGesture = () => {
      if (!enabled) return;
      const ctx = getOrCreateContext();
      if (!ctx) return;
      if (ctx.state === "suspended") {
        ctx
          .resume()
          .then(() => {
            if (ctx.state === "running") {
              contextReady = true;
              events.forEach((ev) => document.removeEventListener(ev, onGesture, true));
            }
          })
          .catch(() => {});
      } else if (ctx.state === "running") {
        contextReady = true;
        events.forEach((ev) => document.removeEventListener(ev, onGesture, true));
      }
    };
    events.forEach((ev) => document.addEventListener(ev, onGesture, { capture: true, passive: true }));
  }

  const SoundEngine = {
    init(buttonEl) {
      loadInitialPreference();
      this.syncButton(buttonEl);

      if (enabled) {
        attachGestureUnlock();
      }

      if (buttonEl) {
        buttonEl.addEventListener("click", () => {
          enabled = !enabled;
          try {
            window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
          } catch {
            // ignore storage errors
          }

          if (enabled) {
            attachGestureUnlock();
            lastCueAt = 0;
            playCue("enable", 0);
          }

          this.syncButton(buttonEl);
        });
      }
    },

    syncButton(buttonEl) {
      if (!buttonEl) return;
      buttonEl.setAttribute("aria-pressed", String(enabled));
      buttonEl.dataset.sound = enabled ? "on" : "off";
      const label = buttonEl.querySelector("[data-sound-label]");
      if (label) {
        label.textContent = enabled ? "Sound On" : "Sound Off";
      }
      buttonEl.title = enabled ? "Mute subtle UI sounds" : "Enable subtle UI sounds";
    },

    isEnabled() {
      return enabled;
    },

    playClick() {
      playCue("click", 80);
    },

    playSectionCue() {
      if (!enabled || !audioCtx || audioCtx.state !== "running") return;
      const now = performance.now();
      if (now - lastSectionCueAt < 350) return;
      lastSectionCueAt = now;
      playCue("section", 120);
    },

    playStepCue() {
      playCue("step", 80);
    },
  };

  window.ZipCryptSound = SoundEngine;
})();
