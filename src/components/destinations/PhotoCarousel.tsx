"use client";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";
import type { Photo } from "@/lib/photos";

const INTERVAL = 4500;

export default function PhotoCarousel({ photos, name }: { photos: Photo[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [seen, setSeen] = useState(() => new Set([0, 1]));
  const startX = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const count = photos.length;
  const playing = count > 1 && !paused && !engaged && !reduced;

  const go = (i: number) => setIndex((i + count) % count);

  // load the current slide and its neighbours only
  useEffect(() => {
    setSeen((s) => new Set([...s, index, (index + 1) % count, (index - 1 + count) % count]));
  }, [index, count]);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearTimeout(t);
  }, [index, playing, count]);

  if (!count) return <div className="h-full bg-gradient-to-br from-lagoon to-night" />;
  const photo = photos[index];

  return (
    <div
      className="relative h-full touch-pan-y overflow-hidden bg-night"
      role="group"
      aria-roledescription="carousel"
      aria-label={`Photographs of ${name}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {photos.map((p, i) => (
        <div key={p.file} aria-hidden={i !== index} className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}>
          {seen.has(i) && (
            <Image
              src={p.file}
              alt={`${name}, photo ${i + 1} of ${count}`}
              fill
              sizes="100vw"
              quality={85}
              preload={i === 0}
              draggable={false}
              className={`object-cover transition-transform duration-[6000ms] ease-out ${i === index && !reduced ? "scale-110" : "scale-100"}`}
            />
          )}
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/50" />

      {count > 1 && (
        <div
          className="absolute inset-x-0 bottom-0"
          onPointerEnter={() => setEngaged(true)}
          onPointerLeave={() => setEngaged(false)}
        >
          <div className="shell flex items-center justify-between gap-3 pb-5">
            <div className="flex gap-2">
              {photos.map((p, i) => (
                <button
                  key={p.file}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === index}
                  className={`relative h-11 w-14 overflow-hidden rounded-lg border-2 transition sm:h-14 sm:w-20 ${i === index ? "border-sun" : "border-white/20 opacity-60 hover:opacity-100"}`}
                >
                  <Image src={p.file} alt="" fill sizes="5rem" className="object-cover" />
                </button>
              ))}
            </div>
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous photo" className="btn btn-ghost size-11 !min-h-0 !p-0"><ArrowLeft className="size-4" /></button>
              <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className="btn btn-ghost size-11 !min-h-0 !p-0">
                {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
              </button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next photo" className="btn btn-ghost size-11 !min-h-0 !p-0"><ArrowRight className="size-4" /></button>
            </div>
          </div>
        </div>
      )}
      <p className="absolute right-4 top-20 max-w-[70%] truncate rounded-full bg-night/60 px-3 py-1 text-[10px] text-white/70">
        Photo: {photo.author} · {photo.license}
      </p>
    </div>
  );
}
