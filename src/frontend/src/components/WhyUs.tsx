import {
  Headphones,
  Heart,
  type LucideIcon,
  Settings,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface WhyUsItem {
  id: string;
  Icon: LucideIcon;
  title: string;
  description: string;
}

const WHY_US_POINTS: WhyUsItem[] = [
  {
    id: "turnaround",
    Icon: Zap,
    title: "Fast Turnaround",
    description:
      "Our streamlined process delivers shortlisted candidates within 48–72 hours of your requirement submission.",
  },
  {
    id: "customized",
    Icon: Settings,
    title: "Customized Hiring Plans",
    description:
      "Every business is unique. We design bespoke recruitment strategies aligned to your culture, goals, and budget.",
  },
  {
    id: "verified",
    Icon: ShieldCheck,
    title: "Verified Talent Pool",
    description:
      "All candidates in our network undergo thorough verification ensuring authenticity, skill match, and reliability.",
  },
  {
    id: "end-to-end",
    Icon: Headphones,
    title: "End-to-End Support",
    description:
      "From job posting and sourcing to offer negotiation and onboarding — we handle the full recruitment lifecycle.",
  },
  {
    id: "culture-fit",
    Icon: Heart,
    title: "Culture-Fit Focus",
    description:
      "We prioritize long-term retention by matching candidates who align with your company values and team dynamics.",
  },
];

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3"
      style={{
        backgroundColor: "oklch(0.58 0.22 60 / 0.18)",
        color: "oklch(0.78 0.18 62)",
      }}
    >
      {children}
    </span>
  );
}

export function WhyUs() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="why-us"
      data-ocid="why-us.section"
      className="py-20 md:py-28 navy-section relative overflow-hidden"
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-[28rem] h-[28rem] rounded-full opacity-5 pointer-events-none"
        style={{ background: "oklch(0.58 0.22 60)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5 pointer-events-none"
        style={{ background: "oklch(0.58 0.22 60)" }}
        aria-hidden="true"
      />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <SectionTag>Our Edge</SectionTag>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            Why Choose OneSource Prime?
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            We don't just fill positions — we build lasting talent partnerships
            that drive business success.
          </p>
        </div>

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 fade-in-scroll ${isVisible ? "is-visible" : ""}`}
        >
          {WHY_US_POINTS.map((point, i) => (
            <div
              key={point.id}
              className="why-us-card rounded-xl p-6 border border-white/10 flex flex-col group"
              style={{
                backgroundColor: "oklch(0.28 0.11 270 / 0.5)",
                transitionDelay: `${i * 90}ms`,
              }}
              data-ocid={`why-us.item.${i + 1}`}
            >
              {/* Orange circle icon */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4 shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: "oklch(0.58 0.22 60)" }}
              >
                <point.Icon
                  className="w-5 h-5"
                  style={{ color: "oklch(0.14 0.02 60)" }}
                  strokeWidth={2}
                />
              </div>
              <h3 className="font-semibold text-white mb-2 text-sm leading-snug">
                {point.title}
              </h3>
              <p className="text-xs text-white/60 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .why-us-card {
          transition: border-color 0.3s ease, background-color 0.3s ease, transform 0.3s ease;
        }
        .why-us-card:hover {
          border-color: oklch(0.58 0.22 60 / 0.4);
          background-color: oklch(0.28 0.11 270 / 0.75);
          transform: translateY(-3px);
        }
      `}</style>
    </section>
  );
}
