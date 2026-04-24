import { useScrollAnimation } from "../hooks/useScrollAnimation";
import type { Testimonial } from "../types";

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rajesh Kumar",
    company: "TechSoft India",
    role: "CTO",
    rating: 5,
    review:
      "OneSource Prime found us the perfect senior developer within 2 weeks. Their screening process is thorough and the candidates were exactly what we needed.",
    avatar: "RK",
  },
  {
    id: "t2",
    name: "Priya Sharma",
    company: "FinServe Corp",
    role: "HR Head",
    rating: 5,
    review:
      "Exceptional service! They understood our culture and delivered candidates who were not just skilled but a perfect culture fit.",
    avatar: "PS",
  },
  {
    id: "t3",
    name: "Amit Patel",
    company: "RetailX",
    role: "Founder",
    rating: 5,
    review:
      "The fastest hiring we have ever done. OneSource Prime's digital approach saved us months of recruitment time.",
    avatar: "AP",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((pos) => (
        <svg
          key={pos}
          className="w-4 h-4"
          fill={pos <= rating ? "oklch(0.58 0.22 60)" : "oklch(0.85 0.008 230)"}
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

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

export function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="testimonials"
      data-ocid="testimonials.section"
      className="py-20 md:py-28 bg-background"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionTag>Client Stories</SectionTag>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real results, real satisfaction — hear from the businesses we've
            helped build stronger teams.
          </p>
        </div>

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid md:grid-cols-3 gap-6 fade-in-scroll ${isVisible ? "is-visible" : ""}`}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className="bg-card rounded-xl p-7 border border-border shadow-subtle card-hover flex flex-col"
              style={{ transitionDelay: `${i * 100}ms` }}
              data-ocid={`testimonials.item.${i + 1}`}
            >
              {/* Star rating */}
              <div className="mb-4">
                <StarRating rating={t.rating} />
              </div>

              {/* Quote */}
              <div
                className="text-5xl font-serif leading-none mb-2 -mt-1 select-none"
                style={{ color: "oklch(0.58 0.22 60 / 0.3)" }}
                aria-hidden="true"
              >
                "
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed italic flex-1 mb-5">
                {t.review}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ backgroundColor: "oklch(var(--primary))" }}
                >
                  {t.avatar}
                </div>
                <div className="min-w-0">
                  <div
                    className="font-bold text-sm truncate"
                    style={{ color: "oklch(var(--primary))" }}
                  >
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
