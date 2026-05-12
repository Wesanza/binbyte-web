import { buildMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import InfraHero from "@/components/services/infra/InfraHero";
import InfraFeatures from "@/components/services/infra/InfraFeatures";
import InfraCTA from "@/components/services/infra/InfraCTA";

export const metadata = buildMetadata({
  title: "Infrastructure & DevOps",
  description:
    "Kubernetes, GitOps, ArgoCD, Terraform, and full observability. Production-grade infrastructure for African SaaS platforms.",
  path: "/services/infrastructure",
});

export default function InfrastructurePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: "Infrastructure & DevOps",
              description:
                "Kubernetes, GitOps, ArgoCD, Terraform, and observability for production SaaS platforms.",
              url: "https://binbyte.co.ke/services/infrastructure",
            })
          ),
        }}
      />
      <InfraHero />
      <InfraFeatures />
      <InfraCTA />
    </>
  );
}
