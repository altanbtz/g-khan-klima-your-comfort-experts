import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ayşe K.",
    area: "Karşıyaka",
    text: "Gökhan Usta çok titiz çalıştı, klimamız ilk günkü gibi oldu. Teşekkürler.",
  },
  {
    name: "Murat D.",
    area: "Bornova",
    text: "Söz verdiği saatte geldi, kombi arızasını hemen çözdü. Tavsiye ederim.",
  },
  {
    name: "Selin Y.",
    area: "Bayraklı",
    text: "Petek temizliği sonrası ısınma sorunumuz kalmadı, dürüst usta.",
  },
];

export function Testimonials() {
  return (
    <section id="yorumlar" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-cool">
            Müşteri Yorumları
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-brand">
            Memnun müşterilerimiz anlatıyor
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl bg-card border border-border p-7 shadow-sm"
            >
              <Quote className="absolute -top-3 left-6 h-7 w-7 text-[var(--brand-warm)] fill-[var(--brand-warm)]" />
              <div className="flex gap-0.5 text-[var(--brand-warm)]">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-foreground/90 leading-relaxed">
                "{r.text}"
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-border">
                <div className="font-semibold text-brand">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.area}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
