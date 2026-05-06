import { Snowflake, Phone, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function Footer() {
  return (
    <footer className="bg-brand text-brand-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--brand-warm)] text-[var(--brand-warm-foreground)]">
              <Snowflake className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold">{BUSINESS.name}</span>
          </div>
          <p className="mt-3 text-sm opacity-80 max-w-sm">
            İzmir Karşıyaka merkezli, profesyonel teknik ekip ile klima, kombi
            ve petek temizliği hizmetleri.
          </p>
        </div>
        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-wider opacity-90">
            İletişim
          </h4>
          <ul className="mt-3 space-y-2 text-sm opacity-90">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[var(--brand-warm)]" />
              <a href={BUSINESS.phoneTel} className="hover:underline">
                {BUSINESS.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-[var(--brand-warm)]" />
              <span>{BUSINESS.shortAddress}</span>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-wider opacity-90">
            Bölgeler
          </h4>
          <p className="mt-3 text-sm opacity-90 leading-relaxed">
            {BUSINESS.areas.join(" · ")}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xs opacity-70 text-center">
          © {new Date().getFullYear()} {BUSINESS.name}. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
