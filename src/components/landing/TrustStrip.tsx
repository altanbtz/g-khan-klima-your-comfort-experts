import { ShieldCheck, Clock, Award, MapPin } from "lucide-react";

const items = [
  { icon: Award, label: "20+ Yıl Tecrübe" },
  { icon: Clock, label: "Aynı Gün Servis" },
  { icon: ShieldCheck, label: "Garantili İşçilik" },
  { icon: MapPin, label: "6 Bölgede Hizmet" },
];

export function TrustStrip() {
  return (
    <section aria-label="Güven göstergeleri" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border md:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-3 bg-card px-4 py-5 text-center"
          >
            <Icon className="h-5 w-5 text-[var(--brand-warm)]" />
            <span className="text-sm font-semibold text-foreground">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
