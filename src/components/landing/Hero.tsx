import { motion } from "framer-motion";
import { Phone, MessageCircle, ShieldCheck, Star } from "lucide-react";
import heroImg from "@/assets/hero-gokhan-klima.jpg";
import { BUSINESS } from "@/lib/business";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* Decorative background */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(1200px 600px at 85% -10%, color-mix(in oklab, var(--brand-warm) 12%, transparent), transparent 60%), radial-gradient(900px 500px at -10% 20%, color-mix(in oklab, var(--brand-cool) 15%, transparent), transparent 60%), linear-gradient(180deg, var(--background), color-mix(in oklab, var(--brand-cool) 4%, var(--background)))",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-cool/30 bg-brand-cool/10 px-3 py-1 text-xs font-semibold text-brand-cool">
            <ShieldCheck className="h-3.5 w-3.5" />
            İzmir Karşıyaka · Aynı Gün Servis
          </span>

          <h1 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] text-brand">
            <span className="block">Gökhan Klima</span>
            <span className="block text-foreground/90 text-3xl sm:text-4xl md:text-5xl mt-2">
              İzmir'in 20 Yıllık{" "}
              <span className="text-[var(--brand-warm)]">Tecrübeli Ustası</span>
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Klima, kombi ve petek temizliğinde profesyonel çözümler.
            Güvenilir işçilik, dakik servis, dürüst fiyat. Çağırın, gelelim.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href={BUSINESS.phoneTel}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--brand-warm)] px-6 py-3.5 text-base font-semibold text-[var(--brand-warm-foreground)] shadow-lg shadow-[color-mix(in_oklab,var(--brand-warm)_35%,transparent)] hover:brightness-105 transition"
            >
              <Phone className="h-5 w-5" /> Hemen Ara
            </a>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[oklch(0.7_0.17_150)] px-6 py-3.5 text-base font-semibold text-white shadow-lg hover:brightness-105 transition"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp'tan Yaz
            </a>
          </div>

          <div className="mt-7 flex items-center gap-5 text-sm text-muted-foreground">
            <div className="flex items-center gap-1 text-[var(--brand-warm)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>Yüzlerce memnun müşteri</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
            <img
              src={heroImg}
              alt="Gökhan Klima ustası bir split klimaya bakım yaparken"
              width={1664}
              height={1088}
              className="h-full w-full object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute -bottom-5 -left-5 sm:-left-8 rounded-2xl bg-brand text-brand-foreground px-5 py-4 shadow-xl"
          >
            <div className="font-display text-3xl font-extrabold leading-none">
              20<span className="text-[var(--brand-warm)]">+</span>
            </div>
            <div className="text-xs font-medium opacity-90 mt-1">
              Yıllık Ustalık
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
