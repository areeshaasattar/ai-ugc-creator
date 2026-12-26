import { getAvailableImages } from "@/lib/assets";
import { siteConfig, siteImages } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";
import { WhyWorkWithMe } from "@/components/WhyWorkWithMe";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  // Server-side check of /public/images — real files replace placeholders automatically.
  const images = getAvailableImages();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brand.shortName,
    description: siteConfig.seo.description,
    url: siteConfig.seo.url,
    email: siteConfig.contact.email,
    ...(images.heroCreator ? { image: `${siteConfig.seo.url}${siteImages.heroCreator.src}` } : {}),
    areaServed: "Worldwide",
    knowsAbout: [
      "AI UGC advertising",
      "AI-generated video ads",
      "Short-form social media ads",
      "Product demonstration videos",
    ],
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero images={images} />
        <Portfolio images={images} />
        <Services images={images} />
        <WhyWorkWithMe images={images} />
        <FinalCTA images={images} />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        // Static, trusted config — safe to inline.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
