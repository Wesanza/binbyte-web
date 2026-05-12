import { buildMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import SaasHero from "@/components/services/saas/SaasHero";
import SaasFeatures from "@/components/services/saas/SaasFeatures";
import SaasCTA from "@/components/services/saas/SaasCTA";

export const metadata = buildMetadata({
  title: "SaaS Platform Development",
  description:
    "End-to-end multi-tenant SaaS platform development for African businesses. From architecture to launch — production-grade from day one.",
  path: "/services/saas-development",
});

export default function SaasDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: "SaaS Platform Development",
              description:
                "End-to-end multi-tenant SaaS development for African businesses.",
              url: "https://binbyte.co.ke/services/saas-development",
            })
          ),
        }}
      />
      <SaasHero />
      <SaasFeatures />
      <SaasCTA />
    </>
  );
}
