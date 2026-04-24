import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];

const SERVICES_LIST = [
  "Talent Acquisition",
  "Recruitment Solutions",
  "Digital Hiring Support",
  "Candidate Screening & Placement",
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", icon: Linkedin, href: "#" },
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "Facebook", icon: Facebook, href: "#" },
];

export function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer data-ocid="footer.section" className="text-white bg-[#0A2342]">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand + tagline + socials */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 bg-[#F47920] text-white">
                OS
              </div>
              <span className="font-display font-bold text-lg leading-snug">
                OneSource <span className="text-[#F47920]">Prime</span>
              </span>
            </div>

            <p className="text-sm leading-relaxed mb-6 text-white/55">
              Connecting Businesses with the Right Talent at the Right Time.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`footer.${label.toLowerCase()}_link`}
                  className="footer-social-icon w-9 h-9 rounded-lg flex items-center justify-center border border-white/15 text-white/65 transition-smooth"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest mb-5 text-white/40">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(id)}
                    data-ocid={`footer.${id}_link`}
                    className="text-sm transition-smooth text-left text-white/60 hover:text-white"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest mb-5 text-white/40">
              Our Services
            </h4>
            <ul className="space-y-3">
              {SERVICES_LIST.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => scrollTo("services")}
                    data-ocid={`footer.service_${service.toLowerCase().replace(/[^a-z0-9]/g, "-")}_link`}
                    className="text-sm transition-smooth text-left text-white/60 hover:text-white"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest mb-5 text-white/40">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#F47920]" />
                <span className="text-sm text-white/60">
                  Purnea, Bihar, India
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#F47920]" />
                <a
                  href="tel:9241640227"
                  data-ocid="footer.phone_link"
                  className="text-sm transition-smooth text-white/60 hover:text-white"
                >
                  +91 92416 40227
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#F47920]" />
                <a
                  href="mailto:info@onesourceprime.com"
                  data-ocid="footer.email_link"
                  className="text-sm transition-smooth text-white/60 hover:text-white break-all"
                >
                  info@onesourceprime.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © 2026 OneSource Prime. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">
            {/* Social icons repeated small in bottom row */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`footer.bottom.${label.toLowerCase()}_link`}
                  className="footer-social-icon w-7 h-7 rounded flex items-center justify-center transition-smooth text-white/45"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>

            <p className="text-xs text-white/35">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-smooth underline underline-offset-2 hover:text-white/70"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .footer-social-icon:hover {
          color: #F47920 !important;
          border-color: rgba(244, 121, 32, 0.4) !important;
        }
      `}</style>
    </footer>
  );
}
