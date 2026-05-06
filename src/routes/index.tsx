import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { TrustStrip } from "@/components/landing/TrustStrip";
import { Services } from "@/components/landing/Services";
import { WhyUs } from "@/components/landing/WhyUs";
import { Areas } from "@/components/landing/Areas";
import { Testimonials } from "@/components/landing/Testimonials";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";
import { MobileStickyActions } from "@/components/landing/MobileStickyActions";

const TITLE =
  "Gökhan Klima — İzmir Karşıyaka Klima, Kombi & Petek Temizliği | 20 Yıl Tecrübe";
const DESCRIPTION =
  "İzmir'de klima montajı, kombi bakımı ve petek temizliği. Profesyonel teknik ekip ile Gökhan Klima — Karşıyaka, Bornova, Bayraklı, Buca, Gaziemir, Karabağlar. ☎ 0554 544 77 24";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Gökhan Klima",
  image: "https://gokhanklima.com/og.jpg",
  telephone: "+90 554 544 77 24",
  priceRange: "₺₺",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dedebaşı, 6051. Sk. No: 35",
    addressLocality: "Karşıyaka",
    addressRegion: "İzmir",
    postalCode: "35560",
    addressCountry: "TR",
  },
  areaServed: ["Karşıyaka", "Bayraklı", "Bornova", "Buca", "Gaziemir", "Karabağlar"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "08:00",
      closes: "22:00",
    },
  ],
  description: DESCRIPTION,
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "izmir klima servisi, karşıyaka kombi bakımı, izmir petek temizliği, klima montajı izmir, kombi arıza izmir, gökhan klima",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "tr_TR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20 md:pb-0">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyUs />
        <Areas />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileStickyActions />
    </div>
  );
}
