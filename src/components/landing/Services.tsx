import { motion } from "framer-motion";
import { Snowflake, Flame, Droplets, Check } from "lucide-react";
import klimaImg from "@/assets/service-klima.jpg";
import kombiImg from "@/assets/service-kombi.jpg";
import petekImg from "@/assets/service-petek.jpg";

const services = [
  {
    icon: Snowflake,
    title: "Klima Hizmetleri",
    img: klimaImg,
    accent: "var(--brand-cool)",
    items: ["Montaj", "Arıza Tespiti & Onarım", "Periyodik Bakım", "Klima Temizleme", "Yer Değiştirme"],
  },
  {
    icon: Flame,
    title: "Kombi Hizmetleri",
    img: kombiImg,
    accent: "var(--brand-warm)",
    items: ["Arıza & Onarım", "Yıllık Bakım", "Kombi Yenileme", "Temizleme", "Yer Değiştirme"],
  },
  {
    icon: Droplets,
    title: "Petek Temizliği",
    img: petekImg,
    accent: "oklch(0.6 0.15 200)",
    items: [
      "Profesyonel makinalı temizlik",
      "Verimli ısınma",
      "Yakıt tasarrufu",
      "Tesisat kontrolü",
    ],
  },
];

export function Services() {
  return (
    <section
      id="hizmetler"
      className="relative py-20 md:py-28 bg-subtle overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 100% 100%, color-mix(in oklab, var(--brand-cool) 8%, transparent), transparent 50%), radial-gradient(circle at 0% 0%, color-mix(in oklab, var(--brand-cool) 5%, transparent), transparent 50%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-cool">
            Hizmetlerimiz
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-brand">
            Klima · Kombi · Petek Temizliği
          </h2>
          <p className="mt-4 text-muted-foreground">
            İzmir genelinde montajdan arızaya, periyodik bakımdan petek
            temizliğine kadar tüm ısıtma-soğutma çözümleri tek elden.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-2xl bg-card border border-border/80 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute top-4 left-4 grid h-12 w-12 place-items-center rounded-xl text-white shadow-lg"
                    style={{ backgroundColor: s.accent }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-brand">
                    {s.title}
                  </h3>
                  <ul className="mt-4 space-y-2 flex-1">
                    {s.items.map((it) => (
                      <li
                        key={it}
                        className="flex items-start gap-2 text-sm text-foreground/80"
                      >
                        <Check
                          className="h-4 w-4 mt-0.5 shrink-0"
                          style={{ color: s.accent }}
                        />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
