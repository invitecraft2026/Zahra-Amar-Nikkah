import { useEffect, useRef, useState } from "react";

import { wedding } from "@/config/wedding";

/** Final volume (0 to 1). Keep it low so the music stays soft in the background */
const TARGET_VOLUME = 0.35;
/** How long the fade-in takes */
const FADE_MS = 2500;

type Timer = { current: number | undefined };

function fadeIn(audio: HTMLAudioElement, timer: Timer) {
  window.clearInterval(timer.current);
  audio.volume = 0;
  const step = TARGET_VOLUME / (FADE_MS / 100);
  timer.current = window.setInterval(() => {
    audio.volume = Math.min(TARGET_VOLUME, audio.volume + step);
    if (audio.volume >= TARGET_VOLUME) window.clearInterval(timer.current);
  }, 100);
}

/** Renders only when a music file is configured in src/config/wedding.ts */
export function MusicControl() {
  const src = wedding.musicSrc;
  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const fadeTimer = useRef<number | undefined>(undefined);
  const [playing, setPlaying] = useState(false);

  /** Auto-start when this component mounts (right after the envelope intro) */
  useEffect(() => {
    const audio = audioRef.current;
    if (!src || !audio) return;

    let cancelled = false;
    const events = ["pointerdown", "touchend", "click", "keydown"] as const;

    const tryPlay = async () => {
      try {
        audio.volume = 0;
        await audio.play();
        fadeIn(audio, fadeTimer);
        setPlaying(true);
        return true;
      } catch {
        return false;
      }
    };

    const removeListeners = () =>
      events.forEach((e) => window.removeEventListener(e, onGesture));

    // Fallback: if the browser blocks autoplay, start on the guest's first tap
    function onGesture(e: Event) {
      // Let the music button handle its own taps
      if (buttonRef.current?.contains(e.target as Node)) return;
      void tryPlay().then((ok) => {
        if (ok) removeListeners();
      });
    }

    void tryPlay().then((ok) => {
      if (!ok && !cancelled) {
        events.forEach((e) =>
          window.addEventListener(e, onGesture, { passive: true }),
        );
      }
    });

    return () => {
      cancelled = true;
      removeListeners();
      window.clearInterval(fadeTimer.current);
      audio.pause();
    };
  }, [src]);

  if (!src) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      window.clearInterval(fadeTimer.current);
      audio.pause();
      setPlaying(false);
    } else {
      audio.volume = 0;
      void audio
        .play()
        .then(() => {
          fadeIn(audio, fadeTimer);
          setPlaying(true);
        })
        .catch(() => setPlaying(false));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="card-luxe fixed right-4 bottom-4 z-40 grid h-11 w-11 place-items-center rounded-full text-gold"
      >
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
            <path d="M9 5v14M15 5v14" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
            <path d="M8 5l11 7-11 7V5z" stroke="currentColor" strokeWidth="1.2" fill="none" />
          </svg>
        )}
      </button>
    </>
  );
}