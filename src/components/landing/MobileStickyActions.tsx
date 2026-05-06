import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function MobileStickyActions() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-[100] md:hidden">
      <div className="flex border-t border-white/10 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
        <a
          href={BUSINESS.phoneTel}
          className="flex-[1.5] flex items-center justify-center gap-3 bg-[var(--brand-warm)] py-4 text-sm font-black text-[var(--brand-warm-foreground)] active:brightness-110 transition-all"
        >
          <Phone className="h-5 w-5 fill-current animate-pulse" />
          <span className="tracking-tighter">HEMEN ARA</span>
        </a>
        <a
          href={BUSINESS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-[oklch(0.7_0.17_150)] py-4 text-sm font-bold text-white active:brightness-110 transition-all"
          aria-label="WhatsApp"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="tracking-tighter">WHATSAPP</span>
        </a>
      </div>
    </div>
  );
}
