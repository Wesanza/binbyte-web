import { buildMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import FintechHero from "@/components/services/fintech/FintechHero";
import FintechFeatures from "@/components/services/fintech/FintechFeatures";
import FintechUseCases from "@/components/services/fintech/FintechUseCases";
import FintechCTA from "@/components/services/fintech/FintechCTA";

export const metadata = buildMetadata({
  title: "Fintech & Payment Systems",
  description:
    "M-PESA Daraja integration, Africa's Talking APIs, subscription billing, reconciliation, and split payment systems built for East African markets.",
  path: "/services/fintech-payments",
});

export default function FintechPaymentsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: "Fintech & Payment Systems",
              description:
                "M-PESA Daraja, Africa's Talking, subscription billing, reconciliation, and split payment systems for East Africa.",
              url: "https://binbyte.co.ke/services/fintech-payments",
            })
          ),
        }}
      />
      <FintechHero />
      <FintechFeatures />
      <FintechUseCases />
      <FintechCTA />
    </>
  );
}
