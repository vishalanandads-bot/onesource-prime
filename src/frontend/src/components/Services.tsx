import { Briefcase, CheckSquare, Monitor, Users } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import type { ServiceCard } from "../types";

interface ServiceCardData extends ServiceCard {
  Icon: React.ComponentType<{ className?: string }>;
}

const SERVICES: ServiceCardData[] = [
  {
    id: "talent-acquisition",
    icon: "",
    Icon: Briefcase,
    title: "Talent Acquisition",
    description:
      "We identify and attract top-tier professionals tailored to your business needs using advanced sourcing strategies and a vast talent database.",
  },
  {
    id: "recruitment-solutions",
    icon: "",
    Icon: Users,
    title: "Recruitment Solutions",
    description:
      "End-to-end recruitment services from job profiling to final placement — designed to reduce time-to-hire and improve candidate quality.",
  },
  {
    id: "digital-hiring-support",
    icon: "",
    Icon: Monitor,
    title: "Digital Hiring Support",
    description:
      "Leverage digital platforms, AI-assisted screening, and modern tools to streamline your hiring funnel and reach qualified candidates faster.",
  },
  {
    id: "candidate-screening",
    icon: "",
    Icon: CheckSquare,
    title: "Candidate Screening & Placement",
    description:
      "Rigorous multi-stage screening including skill assessments, background checks, and culture-fit evaluation before placement.",
  },
];

export function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="services"
      data-ocid="services.section"
      className="py-20 md:py-28 section-alt"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
            style={{
              backgroundColor: "oklch(0.58 0.22 60 / 0.12)",
              color: "oklch(0.45 0.20 58)",
            }}
          >
            What We Do
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-2">
            Our Services
          </h2>
          <div className="flex justify-center mb-4">
            <span
              className="inline-block h-1 w-14 rounded-full"
              style={{ backgroundColor: "oklch(var(--accent))" }}
              aria-hidden="true"
            />
          </div>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From sourcing to placement, we deliver comprehensive recruitment
            solutions tailored to your business needs.
          </p>
        </div>

        {/* Card grid — 1 col mobile, 2 col tablet, 4 col desktop */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 fade-in-scroll ${isVisible ? "is-visible" : ""}`}
          data-ocid="services.list"
        >
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              className="bg-card rounded-xl p-6 border border-border group cursor-pointer transition-smooth hover:-translate-y-1 hover:shadow-elevated"
              style={{ transitionDelay: `${i * 100}ms` }}
              data-ocid={`services.item.${i + 1}`}
            >
              {/* Icon badge */}
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-smooth group-hover:scale-110"
                style={{ backgroundColor: "oklch(0.58 0.22 60 / 0.10)" }}
              >
                <service.Icon className="w-6 h-6 accent-text" />
              </div>

              {/* Title in navy */}
              <h3
                className="font-semibold text-base leading-snug mb-3"
                style={{ color: "oklch(var(--primary))" }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {service.description}
              </p>

              {/* Learn More — orange with arrow */}
              <button
                type="button"
                className="inline-flex items-center gap-1 text-sm font-semibold transition-smooth group/link"
                style={{ color: "oklch(var(--accent))" }}
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                data-ocid={`services.learn_more_button.${i + 1}`}
              >
                Learn More
                <svg
                  className="w-3.5 h-3.5 transition-smooth group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
