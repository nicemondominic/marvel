"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DISPLAY_TIME = 3000;
const FADE_TIME = 300;

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const finished = useRef(false);
  const timer = useRef<ReturnType<typeof window.setTimeout> | null>(null);

  const closeSplash = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setLeaving(true);

    window.setTimeout(() => {
      setVisible(false);
    }, FADE_TIME);
  }, []);

  useEffect(() => {
    timer.current = window.setTimeout(closeSplash, DISPLAY_TIME);
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, [closeSplash]);

  if (!visible) return null;

  return (
    <div
      className={`splash-screen${leaving ? " is-leaving" : ""}`}
      role="dialog"
      aria-label="Marvel Universe introduction"
      aria-modal="true"
    >
      <img
        className="splash-screen__image"
        src="/images/marvel-splash.png"
        alt="Marvel"
        draggable={false}
        onError={(event) => {
          // Keep a clean fallback instead of showing a broken-image icon.
          event.currentTarget.style.display = "none";
        }}
      />

      <button
        className="splash-screen__close"
        type="button"
        onClick={closeSplash}
        disabled={leaving}
        aria-label="Close introduction"
        title="Close introduction"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6 18 18M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
}
