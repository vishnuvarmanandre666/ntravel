"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/site";
import Logo from "../brand/Logo";
import DestinationsMenu from "./DestinationsMenu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1180px)");
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled || open ? "border-white/10 bg-night/85 backdrop-blur-xl" : "border-transparent bg-gradient-to-b from-night/70 to-transparent"
      }`}
    >
      <nav className="shell flex h-[4.5rem] items-center justify-between gap-6" aria-label="Main">
        <Link href="/#home" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo className="h-7 w-auto md:h-8" />
        </Link>
        <ul className="hidden items-center gap-6 min-[1180px]:flex">
          {navLinks.map((l) => (
            l.label === "Destinations" ? <DestinationsMenu key={l.label} /> :
            <li key={l.label}>
              <Link href={l.href} className="relative py-2 text-sm font-medium text-white/80 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-sun after:transition-transform hover:text-white hover:after:scale-x-100">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link href="/#booking" className="btn btn-sun !min-h-10 !px-5 !py-2" onClick={() => setOpen(false)}>
            Book Now
          </Link>
          <button
            type="button"
            className="btn btn-ghost size-10 !min-h-0 !p-0 min-[1180px]:!hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="h-[calc(100svh-4.5rem)] overflow-y-auto bg-night px-6 py-6 min-[1180px]:hidden"
          >
            {navLinks.map((l) => (
              <li key={l.label} className="border-b border-white/10">
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-3xl">
                  {l.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
