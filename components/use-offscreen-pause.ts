import { useEffect, useRef } from "react";

// Marks the element .is-off while it is off screen; globals.css pauses its animations then.
export function useOffscreenPause<T extends Element>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current!;
    const seen = new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting));
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return ref;
}
