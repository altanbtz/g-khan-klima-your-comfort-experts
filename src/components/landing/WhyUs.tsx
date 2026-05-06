import { motion } from "framer-motion";
import { Award, Clock, ShieldCheck, HandCoins, Wrench, ThumbsUp } from "lucide-react";

const reasons = [
  { icon: Award, title: "20 Yıllık Ustalık", desc: "Binlerce başarılı montaj, bakım ve onarım tecrübesi." },
  { icon: Clock, title: "Dakik Servis", desc: "Söz verdiğimiz saatte kapınızdayız, işinizi aksatmıyoruz." },
  { icon: HandCoins, title: "Dürüst Fiyat", desc: "Şeffaf fiyatlandırma, gizli ücret yok." },
  { icon: ShieldCheck, title: "Garantili İşçilik", desc: "Her hizmetimizin arkasında dururuz." },
  { icon: Wrench, title: "Orijinal Yedek Parça", desc: "Sadece kaliteli ve uzun ömürlü parçalar." },
  { icon: ThumbsUp, title: "Yüksek Memnuniyet", desc: "Müşterilerimizden gelen tavsiye ile büyüyoruz." },
];

export function WhyUs() {
  return (
    <section id="neden-biz" className="relative py-20 md:py-28 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--brand) 4%, var(--background)), var(--background))",
        }}
      />
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16 items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-cool">
              Neden Gökhan Klima
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-brand">
              İzmir'de 20 yıldır <span className="text-[var(--brand-warm)]">titiz</span> ve
              <span className="text-brand-cool"> güvenilir</span> işçilik.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Tek kişilik küçük bir servis değil, iki on yıllık deneyimin
              kazandırdığı disiplin. Her cihaza kendi cihazımız gibi bakarız.
            </p>

            <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-brand-cool/30 bg-brand-cool/5 p-4">
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-brand text-brand-foreground font-display text-2xl font-extrabold">
                20+
              </div>
              <div>
                <div className="font-semibold text-brand">Yıllık Tecrübe</div>
                <div className="text-xs text-muted-foreground">
                  Klima · Kombi · Petek Temizliği
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex gap-4 rounded-xl bg-card border border-border p-5"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-cool/10 text-brand-cool">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand">{r.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {r.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
