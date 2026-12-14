"use client";
import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

export function useOnScreen(ref: RefObject<Element | null>, rootMargin = "0px") {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return visible;
}

const MOTION = "(prefers-reduced-motion: reduce)";
const onMotionChange = (notify: () => void) => {
  const query = window.matchMedia(MOTION);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

/** False on the server and during hydration, so both renders always match. */
export function useReducedMotion() {
  return useSyncExternalStore(onMotionChange, () => window.matchMedia(MOTION).matches, () => false);
}
