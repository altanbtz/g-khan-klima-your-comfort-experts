import { MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function FloatingWhatsApp() {
  return (
    <a
      href={BUSINESS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geçin"
      className="fixed bottom-5 right-5 z-50 hidden md:grid h-14 w-14 place-items-center rounded-full bg-[oklch(0.7_0.17_150)] text-white shadow-2xl ring-4 ring-[oklch(0.7_0.17_150)]/25 hover:scale-110 transition"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[var(--brand-warm)] animate-pulse" />
    </a>
  );
}
