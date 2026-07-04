"use client";

import { gsap } from "gsap";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

type MasonryItem = {
  id: string;
  img: string;
  url: string;
  height: number;
};

type GridItem = MasonryItem & {
  x: number;
  y: number;
  w: number;
  h: number;
};

type MasonryProps = {
  items: MasonryItem[];
  ease?: string;
  duration?: number;
  stagger?: number;
  animateFrom?: "bottom" | "top" | "left" | "right" | "center" | "random";
  scaleOnHover?: boolean;
  hoverScale?: number;
  blurToFocus?: boolean;
  colorShiftOnHover?: boolean;
};

const useMedia = (queries: string[], values: number[], defaultValue: number): number => {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    const get = () => values[queries.findIndex((query) => window.matchMedia(query).matches)] ?? defaultValue;
    const handler = () => setValue(get());

    handler();
    const mediaQueries = queries.map((query) => window.matchMedia(query));
    mediaQueries.forEach((query) => query.addEventListener("change", handler));

    return () => mediaQueries.forEach((query) => query.removeEventListener("change", handler));
  }, [defaultValue, queries, values]);

  return value;
};

const useMeasure = <T extends HTMLElement>() => {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    if (!ref.current) return;
    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    resizeObserver.observe(ref.current);

    return () => resizeObserver.disconnect();
  }, []);

  return [ref, size] as const;
};

const preloadImages = async (urls: string[]): Promise<void> => {
  await Promise.all(
    urls.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.src = src;
          img.onload = img.onerror = () => resolve();
        }),
    ),
  );
};

export default function Masonry({
  items,
  ease = "power3.out",
  duration = 0.6,
  stagger = 0.05,
  animateFrom = "bottom",
  scaleOnHover = true,
  hoverScale = 0.95,
  blurToFocus = true,
  colorShiftOnHover = false,
}: MasonryProps) {
  const mediaQueries = useMemo(
    () => ["(min-width:1500px)", "(min-width:1000px)", "(min-width:600px)", "(min-width:400px)"],
    [],
  );
  const columnValues = useMemo(() => [5, 4, 3, 2], []);
  const columns = useMedia(mediaQueries, columnValues, 1);
  const [containerRef, { width }] = useMeasure<HTMLDivElement>();
  const [imagesReady, setImagesReady] = useState(false);
  const hasMounted = useRef(false);

  useEffect(() => {
    preloadImages(items.map((item) => item.img)).then(() => setImagesReady(true));
  }, [items]);

  const grid = useMemo<GridItem[]>(() => {
    if (!width) return [];
    const colHeights = new Array(columns).fill(0);
    const gap = 16;
    const totalGaps = (columns - 1) * gap;
    const columnWidth = (width - totalGaps) / columns;

    return items.map((item) => {
      const col = colHeights.indexOf(Math.min(...colHeights));
      const x = col * (columnWidth + gap);
      const height = item.height;
      const y = colHeights[col];

      colHeights[col] += height + gap;
      return { ...item, x, y, w: columnWidth, h: height };
    });
  }, [columns, items, width]);

  const containerHeight = useMemo(() => {
    if (!grid.length) return 560;
    return Math.max(...grid.map((item) => item.y + item.h));
  }, [grid]);

  useLayoutEffect(() => {
    if (!imagesReady) return;

    const getInitialPosition = (item: GridItem) => {
      const containerRect = containerRef.current?.getBoundingClientRect();
      if (!containerRect) return { x: item.x, y: item.y };

      let direction = animateFrom;
      if (animateFrom === "random") {
        const dirs = ["top", "bottom", "left", "right"] as const;
        direction = dirs[Math.floor(Math.random() * dirs.length)];
      }

      switch (direction) {
        case "top":
          return { x: item.x, y: -200 };
        case "bottom":
          return { x: item.x, y: window.innerHeight + 200 };
        case "left":
          return { x: -200, y: item.y };
        case "right":
          return { x: window.innerWidth + 200, y: item.y };
        case "center":
          return { x: containerRect.width / 2 - item.w / 2, y: containerRect.height / 2 - item.h / 2 };
        default:
          return { x: item.x, y: item.y + 100 };
      }
    };

    grid.forEach((item, index) => {
      const element = containerRef.current?.querySelector(`[data-key="${item.id}"]`);
      if (!element) return;
      const animProps = { x: item.x, y: item.y, width: item.w, height: item.h };

      if (!hasMounted.current) {
        const start = getInitialPosition(item);
        gsap.fromTo(
          element,
          {
            opacity: 0,
            x: start.x,
            y: start.y,
            width: item.w,
            height: item.h,
            ...(blurToFocus && { filter: "blur(10px)" }),
          },
          {
            opacity: 1,
            ...animProps,
            ...(blurToFocus && { filter: "blur(0px)" }),
            duration: 0.8,
            ease: "power3.out",
            delay: index * stagger,
          },
        );
      } else {
        gsap.to(element, { ...animProps, duration, ease, overwrite: "auto" });
      }
    });

    hasMounted.current = true;
  }, [animateFrom, blurToFocus, containerRef, duration, ease, grid, imagesReady, stagger]);

  const handleMouseEnter = (element: HTMLElement) => {
    if (scaleOnHover) {
      gsap.to(element, { scale: hoverScale, duration: 0.3, ease: "power2.out" });
    }
    if (colorShiftOnHover) {
      const overlay = element.querySelector(".color-overlay");
      if (overlay) gsap.to(overlay, { opacity: 0.32, duration: 0.3 });
    }
  };

  const handleMouseLeave = (element: HTMLElement) => {
    if (scaleOnHover) {
      gsap.to(element, { scale: 1, duration: 0.3, ease: "power2.out" });
    }
    if (colorShiftOnHover) {
      const overlay = element.querySelector(".color-overlay");
      if (overlay) gsap.to(overlay, { opacity: 0, duration: 0.3 });
    }
  };

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: containerHeight }}>
      {grid.map((item) => (
        <button
          key={item.id}
          type="button"
          data-key={item.id}
          className="absolute box-content cursor-pointer overflow-hidden rounded-2xl bg-slate-900 shadow-[0_20px_70px_-30px_rgba(34,211,238,0.42)]"
          style={{ willChange: "transform, width, height, opacity" }}
          onClick={() => window.open(item.url, "_blank", "noopener")}
          onMouseEnter={(event) => handleMouseEnter(event.currentTarget)}
          onMouseLeave={(event) => handleMouseLeave(event.currentTarget)}
        >
          <div className="relative h-full w-full bg-cover bg-center" style={{ backgroundImage: `url(${item.img})` }}>
            {colorShiftOnHover ? <div className="color-overlay pointer-events-none absolute inset-0 bg-gradient-to-tr from-cyan-400/50 via-indigo-500/35 to-fuchsia-400/40 opacity-0" /> : null}
          </div>
        </button>
      ))}
    </div>
  );
}
