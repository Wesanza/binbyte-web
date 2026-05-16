const TECH_STACK = [
  { name: "Python",         category: "Backend"   },
  { name: "TypeScript",     category: "Language"  },
  { name: "Go",             category: "Backend"   },
  { name: "Django",         category: "Framework" },
  { name: "Next.js",        category: "Frontend"  },
  { name: "React",          category: "Frontend"  },
  { name: "PostgreSQL",     category: "Database"  },
  { name: "Redis",          category: "Cache"     },
  { name: "Kubernetes",     category: "Infra"     },
  { name: "TensorFlow",     category: "ML"        },
  { name: "M-PESA",         category: "Payments"  },
  { name: "Africa's Talking", category: "Comms"   },
  { name: "ArgoCD",         category: "GitOps"    },
  { name: "Terraform",      category: "IaC"       },
  { name: "Docker",         category: "Infra"     },
  { name: "GraphQL",        category: "API"       },
];

const CATEGORY_COLORS: Record<string, string> = {
  Backend:   "var(--bb-fern)",
  Language:  "var(--bb-forest)",
  Framework: "var(--bb-fern)",
  Frontend:  "var(--bb-sage-mid)",
  Database:  "var(--bb-amber)",
  Cache:     "var(--bb-amber)",
  Infra:     "var(--bb-forest)",
  ML:        "var(--bb-fern)",
  Payments:  "var(--bb-amber)",
  Comms:     "var(--bb-sage-mid)",
  GitOps:    "var(--bb-forest)",
  IaC:       "var(--bb-forest)",
  API:       "var(--bb-sage-mid)",
};

export default function TechStackSection() {
  return (
    <section
      className="py-20"
      style={{ backgroundColor: "var(--bb-dark-surface)", borderTop: "1px solid var(--bb-dark-border)", borderBottom: "1px solid var(--bb-dark-border)" }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <p
          className="font-sans text-[11px] tracking-[0.25em] uppercase mb-3"
          style={{ color: "var(--bb-fern)" }}
        >
          Tech Stack
        </p>
        <h2
          className="font-sans font-bold mb-12"
          style={{ fontSize: "clamp(22px, 3vw, 36px)", color: "var(--bb-mint)" }}
        >
          Tools We Use in Production
        </h2>

        <div className="flex flex-wrap gap-3">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-2 rounded-2xl border px-4 py-2.5"
              style={{
                backgroundColor: "var(--bb-dark-bg)",
                borderColor: "var(--bb-dark-border)",
              }}
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[tech.category] ?? "var(--bb-fern)" }}
              />
              <span className="font-sans text-sm" style={{ color: "var(--bb-mint)" }}>
                {tech.name}
              </span>
              <span
                className="font-sans text-[10px] tracking-widest uppercase"
                style={{ color: "var(--bb-dark-border)" }}
              >
                {tech.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
