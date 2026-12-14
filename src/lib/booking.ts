import { site } from "@/data/site";

export type Enquiry = { from: string; destination: string; date: string; travellers: string; category: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export function validateEnquiry(v: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.from.trim().length < 2) e.from = "Tell us where you are starting from.";
  if (v.destination.trim().length < 2) e.destination = "Where would you like to go?";
  else if (v.destination.trim().toLowerCase() === v.from.trim().toLowerCase()) e.destination = "Choose a destination different from your start.";
  if (!v.date) e.date = "Pick a travel date.";
  else if (v.date < todayISO()) e.date = "The travel date cannot be in the past.";
  const n = Number(v.travellers);
  if (!Number.isInteger(n) || n < 1 || n > 500) e.travellers = "Enter a number from 1 to 500.";
  if (!v.category) e.category = "Select a tour category.";
  return e;
}

/** Without a configured number, WhatsApp asks the visitor to pick a contact. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const enquiryMessage = (v: Enquiry) =>
  [
    "Hello NTRAVELS, I would like to plan a trip.",
    `From: ${v.from.trim()}`,
    `To: ${v.destination.trim()}`,
    `Date: ${v.date}`,
    `Travellers: ${v.travellers}`,
    `Category: ${v.category}`,
  ].join("\n");

export const bookingHref = (prefill: { destination?: string; category?: string } = {}) => {
  const q = new URLSearchParams(prefill as Record<string, string>).toString();
  return `/${q ? `?${q}` : ""}#booking`;
};
