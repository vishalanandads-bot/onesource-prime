import { useNavbarScroll } from "@/hooks/useNavbarScroll";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Industries", id: "industries" },
  { label: "Why Us", id: "why-us" },
  { label: "Contact", id: "contact" },
];

export function Navbar() {
  const { isScrolled, isMenuOpen, toggleMenu, closeMenu } = useNavbarScroll(60);

  const scrollTo = (id: string) => {
    closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-ocid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "shadow-md border-b border-border" : "bg-transparent"
      }`}
      style={
        isScrolled
          ? {
              backgroundColor: "oklch(0.18 0.09 260 / 0.97)",
              backdropFilter: "blur(16px)",
            }
          : undefined
      }
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-2.5 transition-smooth group"
            data-ocid="navbar.logo"
            aria-label="OneSource Prime Home"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm text-white shadow-sm"
              style={{ backgroundColor: "oklch(0.58 0.22 60)" }}
            >
              O
            </div>
            <div className="leading-none">
              <span className="font-display font-bold text-base md:text-lg text-white block leading-tight tracking-tight">
                OneSource{" "}
                <span style={{ color: "oklch(0.82 0.18 62)" }}>Prime</span>
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-8"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="nav-link text-white/85 hover:text-white"
                data-ocid={`navbar.${item.label.toLowerCase().replace(" ", "-")}_link`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:9241640227"
              className="text-sm font-medium text-white/75 hover:text-white transition-smooth flex items-center gap-1.5"
              data-ocid="navbar.phone_link"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              92416 40227
            </a>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="btn-primary text-xs px-5 py-2.5"
              data-ocid="navbar.cta_button"
            >
              Get in Touch
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg transition-smooth text-white hover:bg-white/10"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            data-ocid="navbar.menu_toggle"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div
            className="md:hidden py-4 px-2 border-t border-white/10"
            style={{
              backgroundColor: "oklch(0.16 0.09 260 / 0.97)",
              backdropFilter: "blur(16px)",
            }}
            data-ocid="navbar.mobile_menu"
          >
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/8 transition-smooth rounded-lg"
                data-ocid={`navbar.mobile.${item.id}_link`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-3 px-4 pt-3 border-t border-white/10 flex flex-col gap-3">
              <a
                href="tel:9241640227"
                className="text-sm text-white/60 flex items-center gap-2"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                +91 92416 40227
              </a>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="btn-primary w-full justify-center"
                data-ocid="navbar.mobile.cta_button"
              >
                Get in Touch
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
