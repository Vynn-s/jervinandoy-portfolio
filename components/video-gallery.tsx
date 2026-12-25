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

function SoundGlyph({ on }: { on: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z" fill="currentColor" />
      {on ? <path d="M10.5 5.8a3 3 0 0 1 0 4.4M12.3 4a5.5 5.5 0 0 1 0 8" /> : <path d="m10.5 6 3.5 4M14 6l-3.5 4" />}
    </svg>
  );
}

type ClipProps = { video: Video; onOpen: () => void; muted: boolean; onToggleSound: () => void };

function Clip({ video, onOpen, muted, onToggleSound }: ClipProps) {
  const id = video.youtube ? youtubeId(video.youtube) : null;
  const poster = video.poster ?? (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null);
  const src = video.preview ?? video.file;
  const [ready, setReady] = useState(false);
  const clip = useRef<HTMLVideoElement>(null);

  // React only sets `muted` on first render, so keep the element in step with the shared toggle.
  useEffect(() => {
    if (clip.current) clip.current.muted = muted;
  }, [muted]);

  // Mouse only: touch has no hover, and reduced motion means no surprise playback.
  const enter = (e: React.PointerEvent) => {
    const el = clip.current;
    if (!el || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = muted;
    // Browsers refuse sound before the visitor has clicked anything on the page; fall back to silent.
    el.play().catch(() => {
      el.muted = true;
      el.play().catch(() => {});
    });
  };
  const leave = () => {
    const el = clip.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setReady(false);
  };

  return (
    <li className="clip" style={ratio(video.shape)} onPointerEnter={enter} onPointerLeave={leave}>
      <button type="button" className={`clip-play${ready ? " is-previewing" : ""}`} onClick={() => { leave(); onOpen(); }}>
        <span className="clip-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {poster && <img src={poster} alt="" loading="lazy" decoding="async" />}
          {/* Without a poster the clip is the cover; #t=0.1 makes the browser paint a first frame instead of a blank box. */}
          {src && (
            <video
              ref={clip}
              className={`clip-preview${poster ? "" : " is-cover"}`}
              src={poster ? src : `${src}#t=0.1`}
              preload={poster ? "none" : "metadata"}
              muted
              loop
              playsInline
              aria-hidden="true"
              onPlaying={() => setReady(true)}
            />
          )}
          <span className="clip-badge"><PlayGlyph /></span>
        </span>
        <span className="clip-text">
          <span className="clip-title">{video.title}</span>
          <span className="clip-client">{video.client}</span>
          {video.note && <span className="clip-note">{video.note}</span>}
        </span>
      </button>
      {src && (
        <button type="button" className="clip-sound" aria-label={muted ? "Turn sound on" : "Turn sound off"} aria-pressed={!muted} onClick={onToggleSound}>
          <SoundGlyph on={!muted} />
        </button>
      )}
    </li>
  );
}

export function VideoGallery({ limit, filters = false }: { limit?: number; filters?: boolean }) {
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState<number | null>(null);
  const [muted, setMuted] = useState(true); // one choice for every clip, so it sticks as you move along the row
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
        {videos.map((v, i) => <Clip key={keyOf(v)} video={v} onOpen={() => open(i)} muted={muted} onToggleSound={() => setMuted((m) => !m)} />)}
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
