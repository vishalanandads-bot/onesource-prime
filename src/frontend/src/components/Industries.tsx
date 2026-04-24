import {
  Cpu,
  Factory,
  GraduationCap,
  Heart,
  type LucideIcon,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface IndustryItem {
  id: string;
  Icon: LucideIcon;
  name: string;
}

const INDUSTRIES: IndustryItem[] = [
  { id: "it-tech", Icon: Cpu, name: "IT & Technology" },
  { id: "finance", Icon: TrendingUp, name: "Finance & Banking" },
  { id: "healthcare", Icon: Heart, name: "Healthcare" },
  { id: "retail", Icon: ShoppingCart, name: "Retail & E-commerce" },
  { id: "manufacturing", Icon: Factory, name: "Manufacturing" },
  { id: "education", Icon: GraduationCap, name: "Education" },
];

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3"
      style={{
        backgroundColor: "oklch(0.58 0.22 60 / 0.12)",
        color: "oklch(0.45 0.20 58)",
      }}
    >
      {children}
    </span>
  );
}

export function Industries() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="industries"
      data-ocid="industries.section"
      className="py-20 md:py-28 bg-background"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionTag>Our Reach</SectionTag>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
            Industries We Serve
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Deep domain expertise across diverse sectors ensures we understand
            your specific hiring needs.
          </p>
        </div>

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 fade-in-scroll ${isVisible ? "is-visible" : ""}`}
        >
          {INDUSTRIES.map((industry, i) => (
            <div
              key={industry.id}
              className="industry-card group flex flex-col items-center p-6 rounded-xl border border-border bg-card cursor-default text-center"
              style={{ transitionDelay: `${i * 70}ms` }}
              data-ocid={`industries.item.${i + 1}`}
            >
              <div
                className="industry-icon-wrap w-14 h-14 rounded-full flex items-center justify-center mb-3 transition-all duration-300"
                style={{ backgroundColor: "oklch(0.30 0.14 290 / 0.08)" }}
              >
                <industry.Icon
                  className="industry-icon w-7 h-7 transition-all duration-300"
                  style={{ color: "oklch(0.30 0.14 290)" }}
                  strokeWidth={1.6}
                />
              </div>
              <span className="industry-label text-sm font-medium text-foreground leading-tight transition-all duration-300">
                {industry.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .industry-card {
          transition: background-color 0.3s ease, border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        }
        .industry-card:hover {
          background-color: oklch(0.22 0.10 270);
          border-color: oklch(0.30 0.14 290);
          transform: translateY(-4px);
          box-shadow: 0 12px 32px oklch(0.22 0.10 270 / 0.3);
        }
        .industry-card:hover .industry-icon-wrap {
          background-color: oklch(0.98 0.005 230 / 0.12);
        }
        .industry-card:hover .industry-icon {
          color: oklch(0.98 0.005 230);
        }
        .industry-card:hover .industry-label {
          color: oklch(0.98 0.005 230);
        }
      `}</style>
    </section>
  );
}
