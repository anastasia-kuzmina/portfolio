"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./RentoutsStages.module.css";

export function RentoutsWalkthroughPlayer({
  title,
  poster,
  source,
}: {
  title: string;
  poster: string;
  source: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"idle" | "playing" | "paused" | "ended" | "error">("idle");

  useEffect(() => {
    const video = videoRef.current;
    const stage = video?.closest("details");

    if (!video || !stage) return;

    function pauseWhenClosed() {
      if (!stage?.open) video?.pause();
    }

    stage.addEventListener("toggle", pauseWhenClosed);
    return () => stage.removeEventListener("toggle", pauseWhenClosed);
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (!video.paused && !video.ended) {
      video.pause();
      return;
    }

    if (video.ended) video.currentTime = 0;
    void video.play().catch(() => {
      if (video.error) setState("error");
    });
  }

  const action = state === "playing" ? "Pause" : state === "ended" ? "Replay" : "Play";

  return (
    <div className={styles.walkthroughPlayer} data-state={state}>
      <video
        ref={videoRef}
        aria-label={title}
        poster={poster}
        src={source}
        preload="none"
        playsInline
        onPlay={() => setState("playing")}
        onPause={(event) => {
          if (!event.currentTarget.ended) setState("paused");
        }}
        onEnded={() => setState("ended")}
        onError={() => setState("error")}
      />
      {state === "error" ? (
        <p className={styles.walkthroughError} role="status">Video unavailable</p>
      ) : (
        <button
          className={styles.walkthroughPlay}
          type="button"
          aria-label={action + " " + title}
          onClick={togglePlayback}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            {state === "playing" ? (
              <path d="M7 5h3v14H7zm7 0h3v14h-3z" />
            ) : (
              <path d="M8 4v16l12-8z" />
            )}
          </svg>
        </button>
      )}
    </div>
  );
}
