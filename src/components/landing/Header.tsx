import { useEffect, useState } from "react";
import { Phone, Snowflake, Menu, X } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const links = [
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#neden-biz", label: "Neden Biz" },
  { href: "#bolgeler", label: "Bölgeler" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#iletisim", label: "İletişim" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? "bg-background/85 backdrop-blur border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-brand-foreground shadow-md">
            <Snowflake className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold text-brand leading-none">
            {BUSINESS.name}
            <span className="block text-[10px] font-medium tracking-widest text-[var(--brand-warm)] uppercase">
              İzmir · Güvenilir Teknik Servis
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/80 hover:text-brand transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={BUSINESS.phoneTel}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[var(--brand-warm)] px-4 py-2 text-sm font-semibold text-[var(--brand-warm-foreground)] shadow-md hover:brightness-105 transition"
          >
            <Phone className="h-4 w-4" />
            {BUSINESS.phone}
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menü"
            className="md:hidden grid place-items-center h-10 w-10 rounded-lg border border-border bg-background"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-foreground/80 hover:text-brand border-b border-border/60 last:border-none"
              >
                {l.label}
              </a>
            ))}
            <a
              href={BUSINESS.phoneTel}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-warm)] px-4 py-3 text-sm font-semibold text-[var(--brand-warm-foreground)]"
            >
              <Phone className="h-4 w-4" /> {BUSINESS.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
