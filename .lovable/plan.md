## Gökhan Klima — Tek Sayfa Landing Page

İzmir Karşıyaka merkezli "Gökhan Klima" için modern, dönüşüm odaklı, tek sayfa (one-page) bir landing page kuruyoruz. Tüm bölümler `/` route'unda; üst menü smooth-scroll anchor link'lerle çalışacak. Sticky CTA butonları, floating WhatsApp butonu ve Google Maps embed dahil.

### Bölüm yapısı (yukarıdan aşağıya)

1. **Sticky Header** — Logo (Gökhan Klima), nav (Hizmetler, Bölgeler, Yorumlar, İletişim), sağda "Hemen Ara" butonu.
2. **Hero** — Başlık "Gökhan Klima: İzmir'in 20 Yıllık Tecrübeli Ustası", alt metin, iki CTA (📞 Hemen Ara `tel:05545447724` + WhatsApp `https://wa.me/905545447724`), AI üretilmiş hero görsel, "20 Yıllık Tecrübe" rozeti.
3. **Güven şeridi** — 4 mini-stat: 20+ Yıl Tecrübe · Aynı Gün Servis · Garantili İşçilik · 6 Bölgede Hizmet.
4. **Hizmetler** — 3 kategori, kart grid (Lucide ikon + AI görsel + alt-hizmet listesi):
   - Klima: Montaj, Arıza, Bakım, Temizleme, Yer Değiştirme
   - Kombi: Arıza, Bakım, Yenileme, Temizleme
   - Petek Temizliği: Makinalı profesyonel temizlik
5. **Neden Biz / 20 Yıllık Ustalık** — Büyük badge + 4-6 madde (titiz işçilik, dakiklik, dürüst fiyat, garanti).
6. **Hizmet Bölgeleri** — Buca, Gaziemir, Karabağlar, Bornova, Bayraklı, Karşıyaka — pill/badge grid, harita ikonu vurgulu.
7. **Müşteri Yorumları** — 3 testimonial kartı (verilen metinler), yıldız ikonları.
8. **İletişim + Harita** — Sol: telefon (tel: link), WhatsApp, adres, çalışma saatleri. Sağ: Google Maps iframe embed (anahtarsız), framer-motion ile hafif fade/slide-in animasyon.
9. **Footer** — Marka, telefon, adres, copyright.
10. **Floating WhatsApp** — Sağ alt köşede sabit yeşil yuvarlak buton (Lucide MessageCircle), `wa.me/905545447724` linki.

### Tasarım sistemi

- **Renk paleti** (oklch, `src/styles.css`): Lacivert (primary `#0B2545`), parlak mavi (accent-cool `#1E88E5`), turuncu vurgu (accent-warm `#FF7A00`), açık nötr arka plan, koyu metin.
- **Tipografi**: Display için **Poppins**, body için **Inter** (Google Fonts, root'ta link). Bold başlıklar, generous whitespace.
- **Bileşenler**: shadcn `Button`, `Card`, `Badge`. Lucide ikonlar (Snowflake, Flame, Droplets, Wrench, ShieldCheck, MapPin, Phone, MessageCircle, Star, Clock).
- **Animasyon**: `framer-motion` ile hero ve harita için fade/slide-in (kurulu değilse `bun add framer-motion`).
- **Mobile-first**: Hero tek kolon → md'de 2 kolon. Hizmet grid: 1 → 2 → 3 kolon. Sticky header + floating WhatsApp her boyutta.

### Görseller (AI üretimi, `src/assets/`)

- `hero-gokhan-klima.jpg` (1920×1024, fotoğrafik): üniformalı klima ustası modern bir split klimaya bakım yapıyor, mavi-turuncu ışık tonu.
- `service-klima.jpg`, `service-kombi.jpg`, `service-petek.jpg` (1024×768): her biri ilgili hizmet için temiz, profesyonel görsel.

### SEO (`__root.tsx` + `index.tsx` head())

- Title: "Gökhan Klima — İzmir Karşıyaka Klima, Kombi & Petek Temizliği | 20 Yıl Tecrübe"
- Meta description (<160): "İzmir'de klima montajı, kombi bakımı ve petek temizliği. 20 yıllık usta Gökhan Klima — Karşıyaka, Bornova, Bayraklı, Buca, Gaziemir, Karabağlar. ☎ 0554 544 77 24"
- Anahtar kelimeler: izmir klima servisi, karşıyaka kombi bakımı, izmir petek temizliği, klima montajı izmir.
- Open Graph + Twitter card (hero görseli og:image olarak).
- JSON-LD `LocalBusiness` schema (ad, telefon, adres, geo, openingHours, areaServed) — `index.tsx` head scripts'te.
- Tek H1 (Hero), semantic `<section>` + `aria-label`, görsellerde alt text.
- Telefon `tel:05545447724`, WhatsApp `https://wa.me/905545447724?text=Merhaba...`.

### Teknik notlar

- Tek route: `src/routes/index.tsx` (mevcut placeholder değişecek).
- Bölümler için ayrı bileşenler: `src/components/landing/{Header,Hero,TrustStrip,Services,WhyUs,Areas,Testimonials,Contact,Footer,FloatingWhatsApp}.tsx`.
- Smooth scroll: anchor `<a href="#hizmetler">` + CSS `scroll-behavior: smooth` (`html` üzerinde).
- Google Maps: iframe embed, adres "Dedebaşı, 6051. Sk. No: 35, Karşıyaka/İzmir" — anahtar gerekmez.
- Backend / Lovable Cloud **gerekmez** (form yok, sadece tel/WhatsApp CTA).
- `implement.md` oluşturulmayacak (kullanıcı cevaplamadı; Lovable task tracker yeterli).

### Uygulama adımları

1. `src/styles.css` — yeni renk tokenları (lacivert/mavi/turuncu) ve Poppins/Inter font import.
2. AI görselleri üret (1 hero + 3 hizmet kartı).
3. `bun add framer-motion`.
4. Landing bileşenlerini `src/components/landing/` altında oluştur.
5. `src/routes/index.tsx` — placeholder'ı kaldır, head() ile SEO + JSON-LD, tüm bölümleri compose et.
6. `src/routes/__root.tsx` — genel meta'yı işletme bilgisiyle güncelle.
7. Mobil + masaüstü viewport'ta görsel QA (preview screenshot).
