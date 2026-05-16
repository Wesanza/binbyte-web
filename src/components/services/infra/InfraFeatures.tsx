import SectionLabel from "@/components/ui/SectionLabel";
import { Container, GitBranch, FileCode, Zap, Activity, ShieldCheck } from "lucide-react";

const INFRA_FEATURES = [
  { icon: Container,   title: "Kubernetes Orchestration", description: "Managed cluster setup, namespace strategy, resource limits, horizontal pod autoscaling, and node pool management on AWS EKS, GCP GKE, or bare metal." },
  { icon: GitBranch,   title: "GitOps with ArgoCD",       description: "Declarative infrastructure. Every change tracked in Git, every deployment reviewed, every rollback instant. Continuous delivery without the chaos." },
  { icon: FileCode,    title: "Infrastructure as Code",   description: "Terraform modules for your full cloud footprint — VPCs, databases, load balancers, DNS, secrets management. Version-controlled, peer-reviewed, repeatable." },
  { icon: Zap,         title: "CI/CD Pipelines",          description: "GitHub Actions or GitLab CI pipelines with automated testing, container builds, security scanning, and zero-downtime deployments." },
  { icon: Activity,    title: "Observability Stack",      description: "Prometheus metrics, Grafana dashboards, distributed tracing, structured logging, and PagerDuty alerting. You'll know before your users do." },
  { icon: ShieldCheck, title: "Security & Compliance",    description: "Network policies, RBAC, secrets encryption, container image scanning, and CIS benchmark hardening for production Kubernetes clusters." },
];

export default function InfraFeatures() {
  return (
    <section className="section-py section-px relative overflow-hidden bg-background">
      <div className="relative mx-auto max-w-7xl">

        <div className="mb-4">
          <SectionLabel>Capabilities</SectionLabel>
          <div className="mt-3">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", letterSpacing: "-0.02em", lineHeight: "1.1" }}
            >
              Full DevOps Ownership
            </h2>
          </div>
        </div>

        <div
          className="rounded-2xl border-2 border-dark-surface p-3"
          style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {INFRA_FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="flex flex-col rounded-2xl border-2 border-dark-surface bg-bb-mint p-6"
                >
                  <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg bg-bb-dark-bg/8 text-bb-dark-bg/60">
                    <Icon size={18} strokeWidth={1.6} />
                  </div>
                  <h3 className="mb-2 font-sans text-sm font-semibold leading-snug text-bb-dark-bg">
                    {f.title}
                  </h3>
                  <p className="font-sans text-xs text-bb-dark-bg/55 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex items-center px-2 py-3 border-t border-bb-dark-bg/10">
            <p className="font-sans text-xs text-bb-dark-bg/40 tracking-wide">
              Every capability is battle-tested across live production systems — not sandbox demos.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}