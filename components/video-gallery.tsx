"use client";

import { useRef, useState, type CSSProperties } from "react";
import { VIDEOS, type Video } from "@/lib/data";
import { youtubeId } from "@/lib/youtube";

const RATIO = { wide: 16 / 9, tall: 9 / 16 };
const FILTERS = [
  { value: "all", label: "All" },
  { value: "wide", label: "Wide" },
  { value: "tall", label: "Vertical" },
] as const;
// Shapes of the empty slots shown until VIDEOS has entries.
const SLOTS: Video["shape"][] = ["wide", "tall", "wide", "tall", "wide", "tall", "wide", "tall"];

const ratio = (shape: Video["shape"]) => ({ "--r": RATIO[shape] }) as CSSProperties;

function Cover({ video }: { video: Video }) {
  const id = video.youtube ? youtubeId(video.youtube) : null;
  const poster = video.poster ?? (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null);
  // eslint-disable-next-line @next/next/no-img-element
  if (poster) return <img src={poster} alt="" loading="lazy" />;
  // #t=0.1 makes the browser paint a first frame instead of a blank box.
  return video.file ? <video src={`${video.file}#t=0.1`} preload="metadata" muted playsInline /> : null;
}

export function VideoGallery({ limit, filters = false }: { limit?: number; filters?: boolean }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("all");
  const [playing, setPlaying] = useState<Video | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const match = (shape: Video["shape"]) => filter === "all" || shape === filter;
  const videos = VIDEOS.filter((v) => match(v.shape)).slice(0, limit);
  const slots = SLOTS.filter(match).slice(0, limit);
  const id = playing?.youtube ? youtubeId(playing.youtube) : null;

  const play = (video: Video) => {
    setPlaying(video);
    dialog.current?.showModal();
  };

  return (
    <div className="stack-v gap-16">
      {filters && (
        <div className="filters" role="group" aria-label="Filter by shape">
          {FILTERS.map((f) => (
            <button key={f.value} type="button" className="chip chip-light" aria-pressed={filter === f.value} onClick={() => setFilter(f.value)}>
              {f.label}
            </button>
          ))}
        </div>
      )}

      <ul className="clips">
        {VIDEOS.length
          ? videos.map((v) => (
              <li key={v.title} className="clip" style={ratio(v.shape)}>
                <button type="button" className="clip-play" onClick={() => play(v)}>
                  <Cover video={v} />
                  <span className="clip-title">{v.title}</span>
                </button>
              </li>
            ))
          : slots.map((shape, i) => (
              <li key={`${filter}-${i}`} className="clip clip-empty" style={ratio(shape)}>
                <span className="clip-slot">Slot {String(i + 1).padStart(2, "0")}</span>
                <span className="clip-shape">{shape === "wide" ? "16:9" : "9:16"}</span>
              </li>
            ))}
      </ul>
      {!VIDEOS.length && <p className="shot-note">Videos are on the way. These slots show where they will go.</p>}
      {VIDEOS.length > 0 && !videos.length && <p className="placeholder">No videos in this shape yet.</p>}

      <dialog ref={dialog} className="player" aria-label={playing?.title} onClose={() => setPlaying(null)} onClick={(e) => e.target === dialog.current && dialog.current.close()} data-lenis-prevent>
        {playing && (
          <div className="player-body" style={ratio(playing.shape)}>
            {id ? (
              <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={playing.title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
            ) : playing.file ? (
              <video src={playing.file} poster={playing.poster} controls autoPlay playsInline />
            ) : (
              <p className="placeholder">This video link could not be read.</p>
            )}
            <div className="player-bar">
              <span>{playing.title}</span>
              <button type="button" className="chip chip-light" onClick={() => dialog.current?.close()}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
