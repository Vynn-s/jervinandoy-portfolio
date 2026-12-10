"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { NavIcons } from "@/components/icons";
import { VIDEOS, type Video } from "@/lib/data";
import { youtubeId } from "@/lib/youtube";

const RATIO = { wide: 16 / 9, tall: 9 / 16 };
const CLIENTS = [...new Set(VIDEOS.map((v) => v.client))];
const ratio = (shape: Video["shape"]) => ({ "--r": RATIO[shape] }) as CSSProperties;
const keyOf = (v: Video) => v.youtube ?? v.file ?? v.title;

function PlayGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z" fill="currentColor" />
    </svg>
  );
}

function Clip({ video, onOpen }: { video: Video; onOpen: () => void }) {
  const id = video.youtube ? youtubeId(video.youtube) : null;
  const poster = video.poster ?? (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null);
  const [hovering, setHovering] = useState(false);
  const [ready, setReady] = useState(false);
  const timer = useRef<number>(undefined);
  const file = useRef<HTMLVideoElement>(null);

  // Mouse only: touch has no hover, and reduced motion means no surprise playback.
  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = window.setTimeout(() => setHovering(true), 180);
  };
  const leave = () => {
    clearTimeout(timer.current);
    setHovering(false);
    setReady(false);
  };

  useEffect(() => {
    const el = file.current;
    if (!el) return;
    if (hovering) el.play().then(() => setReady(true), () => {});
    else { el.pause(); el.currentTime = 0.1; }
  }, [hovering]);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <li className="clip" style={ratio(video.shape)}>
      <button type="button" className={`clip-play${ready ? " is-previewing" : ""}`} onClick={onOpen} onPointerEnter={enter} onPointerLeave={leave}>
        <span className="clip-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {poster && <img src={poster} alt="" loading="lazy" />}
          {/* #t=0.1 makes the browser paint a first frame instead of a blank box. */}
          {!poster && video.file && <video ref={file} src={`${video.file}#t=0.1`} preload="metadata" muted loop playsInline />}
          {poster && video.file && hovering && <video ref={file} className="clip-preview" src={video.file} muted loop playsInline />}
          {id && hovering && (
            <iframe
              className="clip-preview"
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&rel=0&iv_load_policy=3&disablekb=1`}
              title=""
              tabIndex={-1}
              aria-hidden="true"
              allow="autoplay; encrypted-media"
              onLoad={() => setReady(true)}
            />
          )}
          <span className="clip-badge"><PlayGlyph /></span>
        </span>
        <span className="clip-text">
          <span className="clip-title">{video.title}</span>
          <span className="clip-client">{video.client}</span>
        </span>
      </button>
    </li>
  );
}

export function VideoGallery({ limit, filters = false }: { limit?: number; filters?: boolean }) {
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const videos = VIDEOS.filter((v) => filter === "all" || v.client === filter).slice(0, limit);
  const playing = index === null ? null : videos[index];
  const id = playing?.youtube ? youtubeId(playing.youtube) : null;
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + videos.length) % videos.length));

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };

  return (
    <div className="stack-v gap-16">
      {filters && CLIENTS.length > 1 && (
        <div className="filters" role="group" aria-label="Filter by client">
          {["all", ...CLIENTS].map((c) => (
            <button key={c} type="button" className="chip chip-light" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c === "all" ? "All" : c}
              <span className="chip-count">{c === "all" ? VIDEOS.length : VIDEOS.filter((v) => v.client === c).length}</span>
            </button>
          ))}
        </div>
      )}

      <ul className="clips">
        {videos.map((v, i) => <Clip key={keyOf(v)} video={v} onOpen={() => open(i)} />)}
      </ul>

      <dialog
        ref={dialog}
        className="player"
        aria-label={playing ? `${playing.title}, ${playing.client}` : undefined}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (videos.length < 2) return;
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {playing && (
          <div className="player-body" style={ratio(playing.shape)}>
            {id ? (
              <iframe key={id} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={playing.title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
            ) : playing.file ? (
              <video key={playing.file} src={playing.file} poster={playing.poster} controls autoPlay playsInline />
            ) : (
              <p className="placeholder">This video link could not be read.</p>
            )}
            <div className="player-bar">
              <div className="player-meta">
                <span className="player-title">{playing.title}</span>
                <span className="player-client">{playing.client}</span>
              </div>
              <div className="player-actions">
                {videos.length > 1 && (
                  <>
                    <span className="player-count" aria-live="polite">{index! + 1} / {videos.length}</span>
                    <button type="button" className="chip chip-light chip-icon" aria-label="Previous video" onClick={() => step(-1)}><NavIcons.arrowLeft /></button>
                    <button type="button" className="chip chip-light chip-icon" aria-label="Next video" onClick={() => step(1)}><NavIcons.arrowRight /></button>
                  </>
                )}
                <button type="button" className="chip chip-light" onClick={() => dialog.current?.close()}>Close</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
