export function CTABanner() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      data-ocid="cta.section"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.18 0.10 268) 0%, oklch(0.26 0.13 285) 100%)",
      }}
      aria-labelledby="cta-heading"
    >
      {/* Decorative radial accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 50%, oklch(0.58 0.22 60 / 0.18) 0%, transparent 55%), radial-gradient(circle at 85% 50%, oklch(0.35 0.14 270 / 0.25) 0%, transparent 55%)",
        }}
      />

      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2
          id="cta-heading"
          className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4 leading-tight"
        >
          Ready to Build Your Dream Team?
        </h2>
        <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Partner with OneSource Prime for faster, smarter hiring.
        </p>
        <button
          type="button"
          onClick={scrollToContact}
          className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-lg font-semibold text-base transition-smooth"
          style={{
            backgroundColor: "oklch(var(--accent))",
            color: "oklch(0.14 0.02 60)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "oklch(0.52 0.24 58)";
            (e.currentTarget as HTMLButtonElement).style.boxShadow =
              "0 8px 24px oklch(0.58 0.22 60 / 0.45)";
            (e.currentTarget as HTMLButtonElement).style.transform =
              "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "oklch(var(--accent))";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            (e.currentTarget as HTMLButtonElement).style.transform =
              "translateY(0)";
          }}
          data-ocid="cta.get_in_touch_button"
        >
          Get in Touch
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
              strokeWidth={2.5}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
