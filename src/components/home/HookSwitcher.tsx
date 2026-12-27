"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import type { HomeCopy } from "@/content/copy";
import { cn } from "@/lib/utils";

type Props = Omit<HomeCopy["switcher"], "title">;

/** Renders two siblings (player and picker) so the hero grid can place each one. */
export function HookSwitcher({
  heading,
  note,
  openingLabel,
  sharedLabel,
  videoLabel,
  hooks,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const hook = hooks[index] ?? hooks[0]!;

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.play().catch(() => undefined);
    }
  }, []);

  function choose(next: number) {
    const video = ref.current;
    const chosen = hooks[next];
    if (!video || !chosen) return;
    setIndex(next);
    setTime(0);
    video.poster = `/video/${chosen.file}.webp`;
    video.src = `/video/${chosen.file}.mp4`;
    video.play().catch(() => undefined);
  }

  function togglePlay() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  }

  const total = duration || hook.hookSeconds * 4;
  const share = (hook.hookSeconds / total) * 100;
  const openingFill = Math.min(1, time / hook.hookSeconds) * 100;
  const sharedFill = Math.max(0, (time - hook.hookSeconds) / (total - hook.hookSeconds)) * 100;

  return (
    <>
      <div className="[grid-area:player]">
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[25rem] overflow-hidden rounded-video bg-line lg:mr-0">
          <video
            ref={ref}
            src={`/video/${hooks[0]!.file}.mp4`}
            poster={`/video/${hooks[0]!.file}.webp`}
            aria-label={videoLabel}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-x-3 bottom-3 flex justify-between">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause ad" : "Play ad"}
              className="grid size-11 place-items-center rounded-full bg-night/75 text-paper transition-colors duration-150 hover:bg-night"
            >
              {playing ? <Pause size={18} weight="fill" /> : <Play size={18} weight="fill" />}
            </button>
            <button
              type="button"
              onClick={() => setMuted(!muted)}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-night/75 px-4 text-small font-medium text-paper transition-colors duration-150 hover:bg-night"
            >
              {muted ? <SpeakerSlash size={18} /> : <SpeakerHigh size={18} />}
              {muted ? "Turn sound on" : "Turn sound off"}
            </button>
          </div>
        </div>

        <div aria-hidden="true" className="mx-auto mt-3 flex w-full max-w-[25rem] gap-1 text-small text-muted lg:mr-0">
          <div style={{ width: `${share}%` }} className="min-w-16">
            <div className="h-1 overflow-hidden rounded-full bg-line">
              <div className="h-full bg-accent" style={{ width: `${openingFill}%` }} />
            </div>
            <span className="mt-1.5 block">{openingLabel}</span>
          </div>
          <div className="flex-1">
            <div className="h-1 overflow-hidden rounded-full bg-line">
              <div className="h-full bg-ink" style={{ width: `${sharedFill}%` }} />
            </div>
            <span className="mt-1.5 block">{sharedLabel}</span>
          </div>
        </div>
      </div>

      <fieldset className="[grid-area:picker]">
        <legend className="mb-3 font-semibold">{heading}</legend>
        <div className="border-b border-line">
          {hooks.map((item, i) => (
            <label
              key={item.id}
              className="group flex cursor-pointer items-start gap-4 border-t border-line py-3.5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input
                type="radio"
                name="opening"
                value={item.id}
                checked={i === index}
                onChange={() => choose(i)}
                className="mt-1 size-[1.125rem] shrink-0 accent-accent outline-none"
              />
              <span>
                <span
                  className={cn(
                    "block leading-snug text-pretty transition-colors duration-150",
                    i === index ? "text-ink" : "text-muted group-hover:text-ink",
                  )}
                >
                  “{item.line}”
                </span>
                <span className="mt-0.5 block text-small text-muted">{item.approach}</span>
              </span>
            </label>
          ))}
        </div>
        <p className="mt-3 max-w-[60ch] text-small text-muted">{note}</p>
      </fieldset>
    </>
  );
}
