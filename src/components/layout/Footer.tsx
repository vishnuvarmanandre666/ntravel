import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { categories } from "@/data/categories";
import { navLinks, site } from "@/data/site";
import { bookingHref, whatsappLink } from "@/lib/booking";
import Logo from "../brand/Logo";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/10 bg-gradient-to-b from-deep to-night pt-20 pb-8">
      <div className="shell grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <Logo className="h-10 w-auto" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">
            A Hyderabad tours and travel company. Pilgrimages, holidays, corporate travel and comfortable journeys, planned with care.
          </p>
          <div className="mt-6">
            <SocialIcons />
          </div>
        </div>
        <nav aria-label="Quick links">
          <h2 className="eyebrow">Quick links</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-sand">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Tour categories">
          <h2 className="eyebrow">Tour categories</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {categories.map((c) => (
              <li key={c.name}>
                <Link href={bookingHref({ category: c.name })} className="hover:text-sand">{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow">Contact</h2>
          <address className="mt-5 space-y-4 text-sm not-italic text-white/70">
            <p className="flex gap-3"><MapPin className="size-5 shrink-0 text-sun" />{site.city}</p>
            <p className="flex gap-3">
              <Phone className="size-5 shrink-0 text-sun" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-sand">{site.phone}</a>
            </p>
            <p className="flex gap-3">
              <Mail className="size-5 shrink-0 text-sun" />
              <a href={`mailto:${site.email}`} className="hover:text-sand">{site.email}</a>
            </p>
          </address>
          <a href={whatsappLink("Hello NTRAVELS!")} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-[#1a8f48] hover:bg-[#1fa855]">
            <MessageCircle className="size-5" /> WhatsApp us
          </a>
        </div>
      </div>
      <div className="shell mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 pr-16 text-xs text-white/50 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <Link href="/credits" className="hover:text-sand">Photo credits</Link>
      </div>
    </footer>
  );
}
