"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Site-wide scroll and text animation. Server components opt in with attributes:
 *   data-split    heading words rise into place
 *   data-scrub    words light up as you scroll
 *   data-reveal   block fades up, neighbours stagger
 *   data-parallax photo drifts behind its frame
 */
export default function ScrollEffects() {
  const pathname = usePathname();

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const splits = gsap.utils.toArray<HTMLElement>("[data-split]").map((el) =>
          SplitText.create(el, {
            type: "lines,words",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.words, {
                yPercent: 120,
                rotate: 5,
                duration: 0.9,
                stagger: 0.06,
                ease: "power4.out",
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              }),
          }),
        );

        gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
          const split = SplitText.create(el, { type: "words", aria: "none" });
          splits.push(split);
          gsap.fromTo(
            split.words,
            { opacity: 0.15 },
            { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 55%", scrub: true } },
          );
        });

        // opacity (not visibility) keeps hidden links reachable by keyboard
        gsap.set("[data-reveal]", { opacity: 0, y: 56 });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 92%",
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", overwrite: true }),
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -8, scale: 1.18 },
            { yPercent: 8, scale: 1.18, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        return () => splits.forEach((s) => s.revert());
      });

      gsap.fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return <div data-progress aria-hidden className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-sun to-coral" />;
}
