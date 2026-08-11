'use client';

import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const isSetupRef = useRef(false);
  const intervalRef = useRef(null);

  // Web Audio API Synthesizer for ambient South Indian wedding melody (Carnatic Mohanam Raga notes)
  const startSynth = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      const ctx = audioCtxRef.current;
      
      // Mohanam Scale Frequencies (Sa Re Ga Pa Da Sa)
      const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
      let step = 0;

      intervalRef.current = setInterval(() => {
        if (!ctx || ctx.state !== 'running') return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Soft sine wave for meditative shehnai/flute effect
        osc.type = 'sine';
        const freq = scale[step % scale.length];
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Envelope
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.3);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 2.0);

        // Alternate step
        step = (step + (Math.random() > 0.4 ? 1 : 2)) % scale.length;
      }, 700);

      isSetupRef.current = true;
      setIsPlaying(true);
    } catch (e) {
      console.warn('Audio playback not supported or blocked:', e);
    }
  };

  const stopSynth = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
    }
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopSynth();
    } else {
      startSynth();
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute background wedding music' : 'Play background wedding music'}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#5A2638] text-[#D4AF6A] border-2 border-[#D4AF6A] shadow-xl hover:scale-105 transition-all duration-300 hover:shadow-[#D85C83]/30"
      >
        {/* Pulsing Ring when playing */}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full border border-[#D4AF6A] animate-ping opacity-60 pointer-events-none" />
        )}

        <div className="relative flex items-center justify-center">
          {isPlaying ? (
            <div className="flex items-end gap-[3px] h-4">
              <span className="w-[3px] bg-[#D4AF6A] h-full animate-[bounce_1s_infinite_100ms]" />
              <span className="w-[3px] bg-[#D4AF6A] h-full animate-[bounce_1s_infinite_300ms]" />
              <span className="w-[3px] bg-[#D4AF6A] h-full animate-[bounce_1s_infinite_200ms]" />
            </div>
          ) : (
            <Music className="w-6 h-6 text-[#D4AF6A] group-hover:rotate-12 transition-transform duration-300" />
          )}
        </div>

        {/* Tooltip */}
        <span className="absolute right-16 px-3 py-1 text-xs font-medium text-white bg-[#5A2638] rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none border border-[#D4AF6A]/30">
          {isPlaying ? 'Pause Music' : 'Play Music'}
        </span>
      </button>
    </div>
  );
}
