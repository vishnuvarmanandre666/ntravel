"use client";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { testimonials } from "@/data/testimonials";

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const reduced = useReducedMotion();
  const t = testimonials[index];
  const go = (d: number) => setIndex((i) => (i + d + testimonials.length) % testimonials.length);
  const playing = !paused && !engaged && !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % testimonials.length), 6500);
    return () => clearTimeout(timer);
  }, [index, playing]);

  return (
    <div
      className="glass mx-auto mt-14 max-w-4xl rounded-[2rem] p-7 text-center md:p-14"
      onPointerEnter={() => setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
      role="group"
      aria-roledescription="carousel"
      aria-label="Traveller stories"
    >
      <MotionConfig reducedMotion="user">
        <div className="grid min-h-[22rem] place-items-center md:min-h-72" aria-live={playing ? "off" : "polite"}>
          <AnimatePresence mode="wait">
            <motion.figure key={index} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.45 }}>
              {t.photo ? (
                <Image src={t.photo} alt={t.name} width={80} height={80} className="mx-auto size-20 rounded-full object-cover ring-2 ring-sun" />
              ) : (
                <span aria-hidden className="mx-auto grid size-20 place-items-center rounded-full bg-gradient-to-br from-aqua to-lagoon font-display text-3xl ring-2 ring-sun">
                  {t.name.split(" ").slice(-1)[0][0]}
                </span>
              )}
              <div className="mt-5 flex justify-center gap-1" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className={`size-5 ${i < t.rating ? "fill-sun text-sun" : "text-white/25"}`} />
                ))}
              </div>
              <blockquote className="mt-5 font-display text-2xl leading-snug text-balance md:text-3xl">“{t.quote}”</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-bold">{t.name}</span>
                <span className="text-white/60"> · {t.trip}</span>
                {t.sample && <span className="ml-2 rounded-full border border-coral/60 px-2 py-0.5 text-[10px] uppercase tracking-widest text-coral">Sample</span>}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </MotionConfig>
      <div className="mt-8 flex items-center justify-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous story" className="btn btn-ghost size-12 !p-0"><ArrowLeft className="size-5" /></button>
        <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className="btn btn-ghost size-12 !p-0">
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next story" className="btn btn-ghost size-12 !p-0"><ArrowRight className="size-5" /></button>
      </div>
    </div>
  );
}
