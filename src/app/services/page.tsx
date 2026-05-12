import { buildMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesProcess from "@/components/services/ServicesProcess";
import  ServicesSection  from "@/components/home/ServicesSection";
import LogoMarquee from "@/components/home/LogoMarquee";
import CTASection             from '@/components/home/CTASection';


export const metadata = buildMetadata({
  title: "Services",
  description:
    "Custom software development, fintech integrations, marketing & growth, and infrastructure services built for African businesses and scaled for the world.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema()) }}
      />
      <ServicesHero />
      <ServicesSection />
      <LogoMarquee />
      <ServicesProcess />
      <CTASection />
    </>
  );
}
