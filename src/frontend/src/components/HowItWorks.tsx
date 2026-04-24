import { ClipboardList, Search, UserCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface StepItem {
  number: string;
  Icon: LucideIcon;
  title: string;
  description: string;
}

const STEPS: StepItem[] = [
  {
    number: "01",
    Icon: ClipboardList,
    title: "Share Your Requirements",
    description:
      "Tell us about your open roles, required skills, team culture, and timeline. Our consultants gather every detail needed for a precise talent search.",
  },
  {
    number: "02",
    Icon: Search,
    title: "We Source & Screen",
    description:
      "Our talent specialists tap our network, post to premium channels, and conduct multi-stage screening to shortlist only the best-fit candidates.",
  },
  {
    number: "03",
    Icon: UserCheck,
    title: "You Hire the Best",
    description:
      "Review curated profiles, conduct final interviews, and hire with confidence. We support offer rollout and smooth onboarding from day one.",
  },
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

function useStaggeredScroll(count: number, threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let i = 0;
          const interval = setInterval(() => {
            i++;
            setVisibleCount(i);
            if (i >= count) clearInterval(interval);
          }, 200);
          observer.unobserve(el);
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [count, threshold]);

  return { ref, visibleCount };
}

export function HowItWorks() {
  const { ref, visibleCount } = useStaggeredScroll(STEPS.length, 0.15);

  return (
    <section
      id="how-it-works"
      data-ocid="how-it-works.section"
      className="py-20 md:py-28 section-alt"
    >
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionTag>Simple Process</SectionTag>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Three clear steps to finding the right talent for your team — fast,
            reliable, and tailored to you.
          </p>
        </div>

        {/* Steps grid */}
        <div ref={ref} className="relative">
          {/* Horizontal connector line — desktop */}
          <div
            className="hidden md:block absolute top-[3.5rem] left-[calc(16.667%+2.5rem)] right-[calc(16.667%+2.5rem)] h-0.5 pointer-events-none"
            style={{ backgroundColor: "oklch(0.90 0.008 230)" }}
            aria-hidden="true"
          >
            {/* Animated fill */}
            <div
              className="h-full transition-all duration-700 ease-out"
              style={{
                backgroundColor: "oklch(0.58 0.22 60)",
                width:
                  visibleCount >= 2
                    ? visibleCount >= 3
                      ? "100%"
                      : "50%"
                    : "0%",
              }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-10 md:gap-6">
            {STEPS.map((step, i) => (
              <div
                key={step.number}
                className="flex flex-col items-center text-center step-item"
                style={{
                  opacity: visibleCount > i ? 1 : 0,
                  transform:
                    visibleCount > i ? "translateY(0)" : "translateY(28px)",
                  transition: `opacity 0.6s ease-out ${i * 0.18}s, transform 0.6s ease-out ${i * 0.18}s`,
                }}
                data-ocid={`how-it-works.step.${i + 1}`}
              >
                {/* Step number circle */}
                <div
                  className="relative w-28 h-28 rounded-full flex flex-col items-center justify-center mb-6 shrink-0 shadow-lg"
                  style={{
                    backgroundColor: "oklch(0.58 0.22 60)",
                    boxShadow: "0 8px 28px oklch(0.58 0.22 60 / 0.35)",
                  }}
                >
                  <step.Icon
                    className="w-6 h-6 mb-1"
                    style={{ color: "oklch(0.14 0.02 60)" }}
                    strokeWidth={2}
                  />
                  <span
                    className="font-display font-bold text-xl leading-none"
                    style={{ color: "oklch(0.14 0.02 60)" }}
                  >
                    {step.number}
                  </span>

                  {/* Mobile vertical connector */}
                  {i < STEPS.length - 1 && (
                    <div
                      className="md:hidden absolute -bottom-10 left-1/2 -translate-x-1/2 w-0.5 h-8"
                      style={{ backgroundColor: "oklch(0.90 0.008 230)" }}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3
                  className="font-display font-bold text-lg mb-3 leading-snug"
                  style={{ color: "oklch(0.22 0.10 270)" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
