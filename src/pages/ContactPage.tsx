import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { business, faqs, services } from "../data";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const whatsappBase = `https://wa.me/${business.intlPhone}`;

const inputClass =
  "w-full rounded-sm border border-ink/15 bg-white px-4 py-3.5 text-sm text-ink placeholder:text-stone/60 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20";

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") ?? services[0].title;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService);
  const [date, setDate] = useState("");
  const [setting, setSetting] = useState<"Indoor" | "Outdoor" | "Both">("Both");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const paramService = searchParams.get("service");
    if (paramService) setService(paramService);
  }, [searchParams]);

  const serviceOptions = Array.from(
    new Set([...services.map((s) => s.title), ...(initialService ? [initialService] : [])])
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello Pixel Pioneer Photography!`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : null,
      `Shoot Type: ${service}`,
      date ? `Preferred Date: ${date}` : null,
      `Setting: ${setting}`,
      location ? `Location: ${location}` : null,
      message ? `Details: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted(true);
    window.open(`${whatsappBase}?text=${encodeURIComponent(lines)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Seo
        title="Contact & Book a Shoot — Pune, Mumbai, Nashik & Maharashtra"
        description="Reserve your wedding, pre-wedding, maternity, baby shoot, or videography date with Pixel Pioneer Photography. Call, WhatsApp, or email for a custom quote across Maharashtra."
        keywords="book photographer Maharashtra, contact Pixel Pioneer Photography, wedding photography booking Pune Mumbai, WhatsApp photographer booking"
        structuredData={faqJsonLd}
      />
      {/* Header */}
      <section className="bg-obsidian px-5 pb-16 pt-32 text-white sm:px-8 md:pt-40 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            as="h1"
            theme="dark"
              eyebrow="Contact &amp; Booking · Maharashtra"
              title="Let’s reserve your date"
              description="Available across Pune, Mumbai, Nashik, Kolhapur, Mahabaleshwar & beyond. Enquiries open directly in WhatsApp for the fastest response."
            />
        </div>
      </section>

      {/* Main Split Section */}
      <section className="bg-ivory px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Direct contact column */}
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
              Direct Studio Contact
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Prefer a quick call or message? Reach us directly any day and we will be glad to
              discuss dates, locations, and custom packages.
            </p>

            <ul className="mt-8 space-y-5">
              <li>
                <a
                  href={`tel:+${business.intlPhone}`}
                  className="group flex items-start gap-4 rounded-sm border border-ink/10 bg-white p-5 transition hover:border-gold"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-obsidian text-gold transition group-hover:bg-gold group-hover:text-obsidian">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-stone uppercase">
                      Call Us
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink">+91 {business.phone}</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={whatsappBase}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4 rounded-sm border border-ink/10 bg-white p-5 transition hover:border-gold"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-obsidian text-gold transition group-hover:bg-gold group-hover:text-obsidian">
                    <MessageCircle size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-stone uppercase">
                      WhatsApp
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink">
                      Quick booking chat
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="group flex items-start gap-4 rounded-sm border border-ink/10 bg-white p-5 transition hover:border-gold"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-obsidian text-gold transition group-hover:bg-gold group-hover:text-obsidian">
                    <Mail size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-stone uppercase">
                      Email
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink break-all">
                      {business.email}
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4 rounded-sm border border-ink/10 bg-white p-5 transition hover:border-gold"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-obsidian text-gold transition group-hover:bg-gold group-hover:text-obsidian">
                    <Instagram size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-stone uppercase">
                      Instagram
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink">@pixel_pioneer1901</p>
                  </div>
                </a>
              </li>
            </ul>

            <div className="mt-8 flex items-center gap-3 rounded-sm bg-cream px-5 py-4 text-xs text-stone">
              <Clock size={16} className="shrink-0 text-gold" />
              <span>Typically responds within 2 hours · Bookings open for upcoming seasons.</span>
            </div>
          </Reveal>

          {/* Enquiry form column */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-sm border border-ink/10 bg-white p-7 shadow-xl shadow-black/[0.04] sm:p-10">
              <h2 className="font-display text-3xl font-medium text-ink">Send an Enquiry</h2>
              <p className="mt-2 text-sm text-stone">
                Fill in your details below — we will format your enquiry and open WhatsApp ready to
                send.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-sm border border-gold/50 bg-cream p-4 text-sm text-ink"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" />
                  <p>
                    Your enquiry has been prepared for WhatsApp! If a new tab didn’t open,{" "}
                    <a
                      href={whatsappBase}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold underline"
                    >
                      tap here to message us directly
                    </a>
                    .
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-ink uppercase"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Aarav &amp; Meera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-ink uppercase"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-ink uppercase"
                    >
                      Type of Shoot *
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={inputClass}
                    >
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-ink uppercase"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-location"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-ink uppercase"
                    >
                      City / Venue
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      placeholder="City or venue name"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <span className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-ink uppercase">
                      Shoot Preference
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Indoor", "Outdoor", "Both"] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSetting(option)}
                          className={`rounded-sm border py-3 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                            setting === option
                              ? "border-gold bg-gold text-obsidian"
                              : "border-ink/15 bg-white text-stone hover:border-gold/60"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-ink uppercase"
                  >
                    Tell Us About Your Vision
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Number of events, photo + video requirements, or any inspirations..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-obsidian px-8 py-4 text-xs font-semibold tracking-[0.2em] text-white uppercase transition hover:bg-gold hover:text-obsidian sm:w-auto cursor-pointer"
                >
                  <Send size={15} /> Send Enquiry on WhatsApp
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-cream px-5 py-20 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            align="center"
            eyebrow="Common Questions"
            title="Before you book"
          />

          <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer"
                  >
                    <span className="font-display text-xl font-medium text-ink sm:text-2xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed text-stone">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
