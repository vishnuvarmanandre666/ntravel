"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function SectionTabs({ tabs }: { tabs: { id: string; title: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState("south");
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useGSAP(
    () => {
      ScrollTrigger.refresh();
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // first view waits for the visitor to scroll to the cards
      const scrollTrigger = first.current ? { trigger: root.current, start: "top 85%", once: true } : undefined;
      first.current = false;
      if (!still) gsap.from(`#panel-${active} li`, { opacity: 0, y: 50, scale: 0.92, duration: 0.6, stagger: 0.05, ease: "power3.out", scrollTrigger });
    },
    { dependencies: [active], scope: root },
  );

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length].id;
    setActive(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <div ref={root} className="mt-10">
      <div role="tablist" aria-label="Destination sections" className="no-scrollbar flex gap-2 overflow-x-auto py-1">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`btn shrink-0 !min-h-10 !px-5 !py-2 ${active === t.id ? "btn-sun" : "btn-ghost"}`}
          >
            {t.title}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} id={`panel-${t.id}`} role="tabpanel" aria-labelledby={`tab-${t.id}`} hidden={active !== t.id} className="mt-8">
          {t.content}
        </div>
      ))}
    </div>
  );
}
