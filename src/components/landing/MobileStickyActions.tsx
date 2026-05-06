import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function MobileStickyActions() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 md:hidden pointer-events-none">
      <div className="flex gap-3 pointer-events-auto">
        <a
          href={BUSINESS.phoneTel}
          className="flex-1 flex items-center justify-center gap-3 rounded-2xl bg-[var(--brand-warm)] py-4 text-sm font-bold text-[var(--brand-warm-foreground)] shadow-2xl shadow-black/20 hover:brightness-105 active:scale-95 transition-all"
        >
          <Phone className="h-5 w-5 fill-current" />
          <span>HEMEN ARA</span>
        </a>
        <a
          href={BUSINESS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[oklch(0.7_0.17_150)] text-white shadow-2xl shadow-black/20 hover:brightness-105 active:scale-95 transition-all"
          aria-label="WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </div>
    </div>
  );
}
