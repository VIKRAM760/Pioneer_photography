import { Link } from "react-router-dom";
import { Aperture, ArrowUpRight, Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { business, services } from "../data";

const whatsapp = `https://wa.me/${business.intlPhone}`;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-obsidian text-white">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-b border-white/10 pb-16 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold">
                <Aperture size={22} strokeWidth={1.6} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl font-semibold tracking-wide">
                  Pixel Pioneer
                </span>
                <span className="mt-1 text-[9px] font-medium tracking-[0.34em] text-gold uppercase">
                  Photography Studio
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Editorial wedding, pre-wedding, maternity, baby and portrait photography paired with
              cinematic 4K filmmaking — crafting timeless stories indoors and outdoors.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={business.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-gold hover:bg-gold hover:text-obsidian"
              >
                <Instagram size={17} />
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-gold hover:bg-gold hover:text-obsidian"
              >
                <MessageCircle size={17} />
              </a>
              <a
                href={`mailto:${business.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-gold hover:bg-gold hover:text-obsidian"
              >
                <Mail size={17} />
              </a>
              <a
                href={`tel:+${business.intlPhone}`}
                aria-label="Phone"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-gold hover:bg-gold hover:text-obsidian"
              >
                <Phone size={17} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-body text-[11px] font-semibold tracking-[0.24em] text-gold uppercase">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {[
                { label: "Home", to: "/" },
                { label: "Portfolio", to: "/portfolio" },
                { label: "Services", to: "/services" },
                { label: "About Studio", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-body text-[11px] font-semibold tracking-[0.24em] text-gold uppercase">
              Specialties
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="transition hover:text-gold"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div className="lg:col-span-3">
            <h3 className="font-body text-[11px] font-semibold tracking-[0.24em] text-gold uppercase">
              Book a Date
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <a
                  href={`tel:+${business.intlPhone}`}
                  className="inline-flex items-center gap-2 transition hover:text-gold"
                >
                  <Phone size={15} className="text-gold" /> +91 {business.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="inline-flex items-center gap-2 transition hover:text-gold"
                >
                  <Mail size={15} className="text-gold" /> {business.email}
                </a>
              </li>
              <li>
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-gold"
                >
                  <Instagram size={15} className="text-gold" /> @pixel_pioneer1901
                </a>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-xs font-semibold tracking-[0.18em] text-gold uppercase transition hover:border-gold hover:text-gold-light"
            >
              Reserve Your Session <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {business.name} · {business.region}. All rights reserved.</p>
          <p>Pune · Mumbai · Nashik · Kolhapur · Indoor &amp; Outdoor</p>
        </div>
      </div>
    </footer>
  );
}
