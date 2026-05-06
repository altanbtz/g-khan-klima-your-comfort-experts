import { MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function Areas() {
  return (
    <section
      id="bolgeler"
      className="relative py-16 md:py-20 bg-subtle border-y border-border overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10 opacity-20"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, color-mix(in oklab, var(--brand-cool) 10%, transparent), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-4 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-cool">
          Hizmet Bölgelerimiz
        </span>
        <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-brand">
          İzmir'in 6 ilçesinde yanınızdayız
        </h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Karşıyaka merkezli olarak çevre ilçelere de aynı gün servis veriyoruz.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {BUSINESS.areas.map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-2 rounded-full border border-brand-cool/30 bg-brand-cool/10 px-4 py-2 text-sm font-semibold text-brand"
            >
              <MapPin className="h-4 w-4 text-brand-cool" />
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
