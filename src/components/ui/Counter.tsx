"use client";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks";

export default function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, { duration: 1.6, ease: "easeOut", onUpdate: (v) => (el.textContent = String(Math.round(v))) });
    return () => controls.stop();
  }, [inView, value, reduced]);

  // the real number is in the server HTML
  return <span ref={ref}>{value}</span>;
}
