export function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      data-ocid="hero.section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Base navy gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.15 0.09 265) 0%, oklch(0.20 0.11 270) 45%, oklch(0.26 0.09 258) 100%)",
          }}
        />

        {/* Abstract geometric accent shapes */}
        <div
          className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, oklch(0.58 0.22 60 / 0.6) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 -left-32 w-[560px] h-[560px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.55 0.18 240 / 0.8) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 left-1/4 w-[320px] h-[320px] rounded-full opacity-8"
          style={{
            background:
              "radial-gradient(circle, oklch(0.40 0.14 280 / 0.5) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Subtle grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.90 0.01 250 / 0.4) 1px, transparent 1px), linear-gradient(90deg, oklch(0.90 0.01 250 / 0.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />

        {/* Diagonal accent stripe */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background:
              "linear-gradient(45deg, transparent 40%, oklch(0.58 0.22 60 / 0.15) 50%, transparent 60%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white pt-24 pb-12">
        {/* Eyebrow label */}
        <div
          className="animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}
        >
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-5 py-2 rounded-full mb-8 border"
            style={{
              backgroundColor: "oklch(0.58 0.22 60 / 0.15)",
              borderColor: "oklch(0.82 0.18 62 / 0.35)",
              color: "oklch(0.90 0.12 62)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: "oklch(0.82 0.18 62)" }}
            />
            Staffing &amp; Recruiting Consulting
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] leading-[1.1] mb-6 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
        >
          Connecting Businesses with the{" "}
          <span
            className="relative inline-block"
            style={{ color: "oklch(0.82 0.18 62)" }}
          >
            Right Talent
            <span
              className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full opacity-60"
              style={{
                backgroundColor: "oklch(0.82 0.18 62)",
                transform: "translateY(4px)",
              }}
              aria-hidden="true"
            />
          </span>{" "}
          at the Right Time
        </h1>

        {/* Subtext */}
        <p
          className="text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up opacity-0"
          style={{
            animationDelay: "0.55s",
            animationFillMode: "forwards",
            color: "oklch(0.88 0.02 250)",
          }}
        >
          We simplify recruitment through digital strategies and a strong talent
          network — faster hiring, better results.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.75s", animationFillMode: "forwards" }}
        >
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="btn-primary px-8 py-4 text-base shadow-lg"
            data-ocid="hero.find_talent_button"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6a4 4 0 11-8 0 4 4 0 018 0zM12 20h.01"
              />
            </svg>
            Find Talent
          </button>
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="btn-outline px-8 py-4 text-base"
            data-ocid="hero.find_job_button"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6a4 4 0 11-8 0 4 4 0 018 0zM12 20h.01"
              />
            </svg>
            Find a Job
          </button>
        </div>

        {/* Trust indicators */}
        <div
          className="mt-16 flex flex-wrap items-center justify-center gap-6 md:gap-10 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.95s", animationFillMode: "forwards" }}
        >
          {[
            { value: "500+", label: "Successful Placements" },
            { value: "50+", label: "Satisfied Clients" },
            { value: "48h", label: "Avg. Turnaround" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl font-display font-bold"
                style={{ color: "oklch(0.82 0.18 62)" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-white/55 mt-0.5 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll chevron */}
        <div
          className="mt-12 animate-bounce opacity-40"
          aria-hidden="true"
          style={{ animationDelay: "1.2s" }}
        >
          <svg
            className="w-6 h-6 mx-auto text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
