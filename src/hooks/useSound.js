import { useRef, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';

/**
 * Synthesizes soft UI click, roulette tick, and winner chime sounds
 * using the native Web Audio API.
 */
export function useSound() {
  const [isMuted, setIsMuted] = useLocalStorage('decidefast_muted', false);
  const audioCtxRef = useRef(null);

  const getContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }

    return audioCtxRef.current;
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, [setIsMuted]);

  const playClick = useCallback(() => {
    if (isMuted) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.035);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.045);
  }, [isMuted, getContext]);

  const playTick = useCallback(
    (progress = 0) => {
      if (isMuted) return;
      const ctx = getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Gentle pitch lift as the roulette nears the winner
      const baseFreq = 440 + Math.min(Math.max(progress, 0), 1) * 220;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + 0.04);

      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    },
    [isMuted, getContext]
  );

  const playChime = useCallback(() => {
    if (isMuted) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Soft major triad arpeggio: C5, E5, G5
    const notes = [523.25, 659.25, 783.99];

    notes.forEach((freq, idx) => {
      const startTime = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.075, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.45);
    });
  }, [isMuted, getContext]);

  return {
    isMuted,
    toggleMute,
    playClick,
    playTick,
    playChime,
  };
}
