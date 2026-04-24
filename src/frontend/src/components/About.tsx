import { useCounterAnimation } from "../hooks/useCounterAnimation";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import type { Stat } from "../types";

const STATS: Stat[] = [
  { value: 500, suffix: "+", label: "Placements" },
  { value: 50, suffix: "+", label: "Clients" },
  { value: 4, suffix: "", label: "Core Services" },
  { value: 100, suffix: "%", label: "Commitment" },
];

function StatCounter({ stat }: { stat: Stat }) {
  const { count, ref } = useCounterAnimation(stat.value, 1800);
  return (
    <div className="text-center" ref={ref as React.RefObject<HTMLDivElement>}>
      <div
        className="text-4xl md:text-5xl font-display font-bold mb-1"
        style={{ color: "oklch(var(--accent))" }}
      >
        {count}
        {stat.suffix}
      </div>
      <div
        className="text-sm font-medium"
        style={{ color: "oklch(var(--primary))", opacity: 0.75 }}
      >
        {stat.label}
      </div>
    </div>
  );
}

export function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-20 md:py-28 bg-background"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid lg:grid-cols-2 gap-14 items-center fade-in-scroll ${isVisible ? "is-visible" : ""}`}
        >
          {/* Left — text content */}
          <div>
            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
              style={{
                backgroundColor: "oklch(0.58 0.22 60 / 0.12)",
                color: "oklch(0.45 0.20 58)",
              }}
            >
              About Us
            </span>

            {/* Heading with orange accent underline */}
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-2 leading-tight">
              About OneSource Prime
            </h2>
            <div className="mb-5">
              <span
                className="inline-block h-1 w-16 rounded-full"
                style={{ backgroundColor: "oklch(var(--accent))" }}
                aria-hidden="true"
              />
            </div>

            <p className="text-muted-foreground leading-relaxed mb-5">
              OneSource Prime is a digital talent placement company dedicated to
              connecting businesses with the right talent. Founded in 2026 and
              headquartered in Purnea, Bihar, we specialize in efficient,
              reliable, and customized hiring solutions across various
              industries.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our mission is to simplify the recruitment process by leveraging
              digital strategies and a strong talent network, ensuring faster
              hiring and better results for both employers and job seekers
              alike.
            </p>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("services")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-primary"
              data-ocid="about.explore_services_button"
            >
              Explore Our Services
            </button>
          </div>

          {/* Right — stats 2×2 grid */}
          <div className="grid grid-cols-2 gap-6" data-ocid="about.stats_grid">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="rounded-xl p-8 text-center border border-border shadow-subtle transition-smooth hover:shadow-elevated"
                style={{ backgroundColor: "oklch(0.97 0.006 250)" }}
                data-ocid={`about.stat.${i + 1}`}
              >
                <StatCounter stat={stat} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
