import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/booking";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hello NTRAVELS, I would like to know about your tours.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NTRAVELS on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#1fa855] shadow-xl shadow-black/40 transition-transform hover:scale-110"
    >
      <MessageCircle className="size-7" />
    </a>
  );
}
