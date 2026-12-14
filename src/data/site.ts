/**
 * Company details. Phone, email and social links are PLACEHOLDERS:
 * replace them before going live.
 */
export const site = {
  name: "NTRAVELS",
  tagline: "Your Journey Begins Here.",
  description:
    "NTRAVELS is a Hyderabad tours and travel company offering pilgrimage tours, holiday packages, corporate and group travel, and comfortable coaches and cabs across India.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  city: "Hyderabad, Telangana, India",
  phone: "+91 00000 00000",
  email: "hello@ntravels.example",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  social: [
    { name: "Instagram", href: "https://www.instagram.com/" },
    { name: "Facebook", href: "https://www.facebook.com/" },
    { name: "YouTube", href: "https://www.youtube.com/" },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Destinations", href: "/destinations" },
  { label: "Tours", href: "/#tours" },
  { label: "Packages", href: "/#packages" },
  { label: "Pilgrimage", href: "/#pilgrimage" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
] as const;
