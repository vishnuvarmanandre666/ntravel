"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useOnScreen } from "@/lib/hooks";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Pins the sea film while the server-rendered chapters scroll over it. */
export default function HeroExperience({ chapters }: { chapters: ReactNode[] }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const active = useOnScreen(root);
  const [src, setSrc] = useState<string>();
  const [wanted, setWanted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const playing = wanted && !blocked;

  // pick the file for this screen; reduced motion starts on the still frame
  useEffect(() => {
    setSrc(window.matchMedia("(max-width: 900px)").matches ? "/video/ocean-720.mp4" : "/video/ocean-1080.mp4");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setWanted(false);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    v.muted = true;
    if (active && playing) v.play().catch((e) => e.name === "NotAllowedError" && setBlocked(true));
    else v.pause();
  }, [src, active, playing]);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-chapter]");
      gsap.set(panels.slice(1), { autoAlpha: 0, y: 60 });
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 0.5 },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      // timeline is 4 units long: chapter swaps happen around 1 and 3
      tl.to("[data-hint]", { autoAlpha: 0, duration: 0.3 }, 0)
        .to(panels[0], { autoAlpha: 0, y: -60 }, 0.6)
        .to(panels[1], { autoAlpha: 1, y: 0 }, 1.2)
        .to(panels[1], { autoAlpha: 0, y: -60 }, 2.5)
        .to(panels[2], { autoAlpha: 1, y: 0 }, 3.1)
        .to({}, { duration: 0.4 }, 3.6);
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // slow push in, like a boat drifting towards the shore
        tl.fromTo("[data-film]", { scale: 1 }, { scale: 1.22, ease: "none", duration: 4 }, 0);

        // opening headline arrives letter by letter
        const title = SplitText.create(panels[0].querySelector("h1"), { type: "words,chars", mask: "chars" });
        gsap.from(title.chars, { yPercent: 110, duration: 0.8, stagger: 0.035, ease: "back.out(1.6)", delay: 0.2 });
        gsap.from(panels[0].querySelectorAll("p, a"), { opacity: 0, y: 30, duration: 0.8, stagger: 0.12, ease: "power3.out", delay: 0.6 });

        // later chapters build word by word as you scroll to them
        const later = [panels[1], panels[2]].map((panel, i) => {
          const words = SplitText.create(panel.querySelector("h2"), { type: "words" });
          tl.from(words.words, { opacity: 0, x: 60, stagger: 0.04, duration: 0.3 }, i ? 3.1 : 1.2);
          return words;
        });
        return () => [title, ...later].forEach((s) => s.revert());
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} id="home" className="relative h-[320svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div data-film className="absolute inset-0 origin-[50%_60%]">
          <video
            ref={video}
            src={src}
            poster="/images/ocean-poster.jpg"
            muted
            loop
            playsInline
            preload="auto"
            aria-label="A paddle boarder on turquoise water beside a white sand beach"
            className="size-full object-cover"
          />
        </div>
        {/* legibility shading behind the copy */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/95 via-night/45 to-transparent md:bg-gradient-to-r md:from-night/85 md:via-night/35" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />

        {chapters.map((chapter, i) => (
          <div key={i} data-chapter className="pointer-events-none absolute inset-0 flex items-end md:items-center">
            <div className="shell pb-20 pt-24 md:pb-0">
              <div className="pointer-events-auto max-w-2xl">{chapter}</div>
            </div>
          </div>
        ))}

        <div data-hint className="pointer-events-none absolute inset-x-0 bottom-6 hidden flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-white/70 md:flex">
          Scroll to travel
          <span className="h-8 w-px animate-pulse bg-gradient-to-b from-sun to-transparent" />
        </div>

        <button
          type="button"
          onClick={() => {
            setBlocked(false);
            setWanted(!playing);
          }}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="btn btn-ghost absolute right-5 top-24 size-10 !min-h-0 !p-0"
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
      </div>
    </div>
  );
}
