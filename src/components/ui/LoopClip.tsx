"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface LoopClipProps {
  file: string;
  alt: string;
  className?: string;
}

/** Silent looping clip. Plays only while on screen, and never by itself under reduced motion. */
export function LoopClip({ file, alt, className }: LoopClipProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const stoppedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stoppedByUser.current = true;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !stoppedByUser.current) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    stoppedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  }

  return (
    <div className={cn("relative overflow-hidden rounded-video bg-line", className)}>
      <video
        ref={ref}
        src={`/video/${file}.mp4`}
        poster={`/video/${file}.webp`}
        aria-label={alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} video: ${alt}`}
        className="absolute right-1 bottom-1 grid size-11 place-items-center"
      >
        <span className="grid size-8 place-items-center rounded-full bg-night/70 text-paper">
          {playing ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}
        </span>
      </button>
    </div>
  );
}
