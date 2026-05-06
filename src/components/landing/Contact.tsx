import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    BUSINESS.address,
  )}&output=embed`;

  return (
    <section id="iletisim" className="py-20 md:py-28 bg-card border-t border-border">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-cool">
            İletişim
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-brand">
            Hemen ulaşın, kapınıza gelelim
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <a
              href={BUSINESS.phoneTel}
              className="flex items-center gap-4 rounded-2xl bg-brand text-brand-foreground p-5 shadow-lg hover:brightness-110 transition"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--brand-warm)] text-[var(--brand-warm-foreground)]">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider opacity-80">
                  Telefon
                </div>
                <div className="font-display text-xl font-bold">
                  {BUSINESS.phone}
                </div>
              </div>
            </a>

            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-[oklch(0.7_0.17_150)] text-white p-5 shadow-lg hover:brightness-110 transition"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/20">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider opacity-90">
                  WhatsApp
                </div>
                <div className="font-display text-xl font-bold">
                  Mesaj Gönder
                </div>
              </div>
            </a>

            <div className="rounded-2xl border border-border bg-background p-5">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-brand-cool shrink-0" />
                <div>
                  <div className="font-semibold text-brand">Adres</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {BUSINESS.shortAddress}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-start gap-3">
                <Clock className="h-5 w-5 mt-0.5 text-brand-cool shrink-0" />
                <div>
                  <div className="font-semibold text-brand">Çalışma Saatleri</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {BUSINESS.hours}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-2xl border border-border shadow-lg min-h-[360px]"
          >
            <iframe
              title="Gökhan Klima Konum"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full min-h-[360px]"
              style={{ border: 0 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
