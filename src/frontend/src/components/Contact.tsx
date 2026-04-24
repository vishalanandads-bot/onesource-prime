import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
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

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Full name is required.";
  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.phone.trim() && !/^[+\d\s\-()]{7,15}$/.test(values.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!values.message.trim()) errors.message = "Message is required.";
  return errors;
}

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    label: "Headquarters",
    value: "Purnea, Bihar, India",
    href: null,
    ocid: "contact.address",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 92416 40227",
    href: "tel:9241640227",
    ocid: "contact.phone_link",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@onesourceprime.com",
    href: "mailto:info@onesourceprime.com",
    ocid: "contact.email_link",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.onesourceprime.com",
    href: "https://www.onesourceprime.com",
    ocid: "contact.website_link",
  },
];

const INITIAL_FORM: FormState = { name: "", email: "", phone: "", message: "" };

export function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormState, boolean>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name as keyof FormState]) {
      setErrors(validateForm({ ...values, [name]: value }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateForm(values));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched: Partial<Record<keyof FormState, boolean>> = {
      name: true,
      email: true,
      phone: true,
      message: true,
    };
    setTouched(allTouched);
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
    setValues(INITIAL_FORM);
    setTouched({});
    setErrors({});
  };

  const inputClass = (field: keyof FormState) =>
    `w-full px-4 py-3 rounded-lg border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-smooth bg-background ${
      touched[field] && errors[field]
        ? "border-destructive focus:ring-destructive/30"
        : "border-input focus:ring-primary/30 focus:border-primary"
    }`;

  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="py-20 md:py-28 section-alt"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionTag>Contact Us</SectionTag>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Have a hiring requirement? Reach out and we'll get back to you
            within 24 hours.
          </p>
        </div>

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid lg:grid-cols-2 gap-12 items-start fade-in-scroll ${
            isVisible ? "is-visible" : ""
          }`}
        >
          {/* Contact Form */}
          <div className="bg-card rounded-2xl p-8 border border-border shadow-subtle">
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center py-14 text-center"
                data-ocid="contact.success_state"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                  style={{ backgroundColor: "oklch(0.58 0.22 60 / 0.12)" }}
                >
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="oklch(0.52 0.22 58)"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-2">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                  Thank you! We will be in touch shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-semibold transition-smooth"
                  style={{ color: "oklch(var(--accent))" }}
                  data-ocid="contact.send_another_button"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                data-ocid="contact.form"
              >
                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label
                      className="block text-sm font-medium text-foreground mb-1.5"
                      htmlFor="contact-name"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Your full name"
                      className={inputClass("name")}
                      data-ocid="contact.name_input"
                      autoComplete="name"
                    />
                    {touched.name && errors.name && (
                      <p
                        className="mt-1.5 text-xs text-destructive"
                        data-ocid="contact.name.field_error"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium text-foreground mb-1.5"
                      htmlFor="contact-email"
                    >
                      Email Address <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="your@email.com"
                      className={inputClass("email")}
                      data-ocid="contact.email_input"
                      autoComplete="email"
                    />
                    {touched.email && errors.email && (
                      <p
                        className="mt-1.5 text-xs text-destructive"
                        data-ocid="contact.email.field_error"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone */}
                <div className="mb-4">
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="contact-phone"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="+91 XXXXX XXXXX"
                    className={inputClass("phone")}
                    data-ocid="contact.phone_input"
                    autoComplete="tel"
                  />
                  {touched.phone && errors.phone && (
                    <p
                      className="mt-1.5 text-xs text-destructive"
                      data-ocid="contact.phone.field_error"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="contact-message"
                  >
                    Message <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us about your hiring requirements..."
                    className={`${inputClass("message")} resize-none`}
                    data-ocid="contact.message_textarea"
                  />
                  {touched.message && errors.message && (
                    <p
                      className="mt-1.5 text-xs text-destructive"
                      data-ocid="contact.message.field_error"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3.5 text-base"
                  data-ocid="contact.submit_button"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            {CONTACT_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border shadow-subtle"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "oklch(0.58 0.22 60 / 0.1)" }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: "oklch(var(--accent))" }}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-muted-foreground mb-0.5 uppercase tracking-wide">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-medium text-foreground hover:text-accent transition-smooth break-all"
                        data-ocid={item.ocid}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div
                        className="text-sm font-medium text-foreground"
                        data-ocid={item.ocid}
                      >
                        {item.value}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Office hours */}
            <div className="p-5 rounded-xl border border-border bg-card shadow-subtle">
              <div className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                Office Hours
              </div>
              <div className="space-y-1.5 text-sm text-foreground">
                <div className="flex justify-between">
                  <span>Monday – Saturday</span>
                  <span className="font-semibold">9:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
