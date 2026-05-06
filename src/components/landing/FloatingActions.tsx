import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col gap-3">
      <a
        href={BUSINESS.phoneTel}
        aria-label="Hemen Ara"
        className="grid h-14 w-14 place-items-center rounded-full bg-[var(--brand-warm)] text-[var(--brand-warm-foreground)] shadow-2xl hover:scale-110 transition-transform active:scale-95"
      >
        <Phone className="h-6 w-6 fill-current animate-pulse" />
      </a>
      <a
        href={BUSINESS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişime geçin"
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[oklch(0.7_0.17_150)] text-white shadow-2xl hover:scale-110 transition-transform active:scale-95"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[var(--brand-warm)] animate-pulse" />
      </a>
    </div>
  );
}
