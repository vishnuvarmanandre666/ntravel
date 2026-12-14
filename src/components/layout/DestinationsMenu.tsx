"use client";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { sections } from "@/data/sections";

const columns = [["north"], ["south"], ["east", "west"], ["north-east", "central", "spiritual"], ["honeymoon", "educational"]];

export default function DestinationsMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <li ref={root}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="destinations-menu"
        onClick={() => setOpen((o) => !o)}
        className="flex cursor-pointer items-center gap-1 py-2 text-sm font-medium text-white/80 hover:text-white"
      >
        Destinations <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div id="destinations-menu" className="absolute inset-x-0 top-full max-h-[calc(100svh-4.5rem)] overflow-y-auto border-b border-sun/30 bg-night/[0.98]">
          <div className="shell grid grid-cols-5 gap-8 py-8">
            {columns.map((ids) => (
              <div key={ids[0]} className="space-y-6">
                {ids.map((id) => {
                  const s = sections.find((x) => x.id === id)!;
                  return (
                    <div key={id}>
                      <p className="border-b border-white/15 pb-2 text-sm font-bold text-sun">{s.title}</p>
                      <ul className="mt-2">
                        {s.entries.map((e) => (
                          <li key={e.label}>
                            <Link href={`/destinations/${e.slug}`} onClick={() => setOpen(false)} className="block py-1 text-sm text-white/75 hover:translate-x-1 hover:text-sand">
                              {e.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
                {ids.includes("educational") && (
                  <Link href="/destinations" onClick={() => setOpen(false)} className="btn btn-sun w-full">View all</Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </li>
  );
}
