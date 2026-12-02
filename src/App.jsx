import { useEffect } from "react";
import { materials, services, site } from "./config";
import { formatPhone, whatsappDigits } from "./whatsapp";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Materials from "./components/Materials";
import Coverage from "./components/Coverage";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function structuredData() {
  const phone = formatPhone(whatsappDigits());
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.legalName,
    description: `${site.tagline} en ${site.comuna}, ${site.region}.`,
    areaServed: `${site.comuna}, ${site.region}, ${site.country}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.comuna,
      addressRegion: site.region,
      addressCountry: "CL",
      ...(site.address ? { streetAddress: site.address } : {}),
    },
    ...(phone ? { telephone: phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.url ? { url: site.url } : {}),
    makesOffer: [
      ...services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title },
      })),
      ...materials.map((material) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Product", name: material.title },
      })),
    ],
  };

  return JSON.stringify(data);
}

export default function App() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = structuredData();
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <Services />
        <Materials />
        <Coverage />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
