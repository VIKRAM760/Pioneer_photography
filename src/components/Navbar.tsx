import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Aperture, Menu, Phone, X } from "lucide-react";
import { business } from "../data";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solidHeader = !isHome || scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? "border-b border-white/10 bg-obsidian/92 shadow-lg shadow-black/25 backdrop-blur-md"
          : "bg-gradient-to-b from-obsidian/75 via-obsidian/30 to-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3 text-white focus-visible:outline-gold"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold transition duration-300 group-hover:rotate-45 group-hover:bg-gold group-hover:text-obsidian">
            <Aperture size={20} strokeWidth={1.6} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl font-semibold tracking-wide text-white">
              Pixel Pioneer
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.34em] text-gold uppercase">
              Photography
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative py-2 text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                    isActive ? "text-gold" : "text-white/80 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gold transition-transform duration-300 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:+${business.intlPhone}`}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-white/75 transition hover:text-gold"
          >
            <Phone size={14} className="text-gold" />
            {business.phone}
          </a>
          <Link
            to="/contact"
            className="rounded-full border border-gold bg-gold px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-obsidian uppercase transition hover:bg-gold-light"
          >
            Book a Shoot
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-gold hover:text-gold lg:hidden cursor-pointer"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-20 z-40 flex flex-col justify-between bg-obsidian/98 px-6 py-10 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <ul className="flex flex-col divide-y divide-white/10">
          {navItems.map((item, idx) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between py-5 font-display text-3xl font-medium transition ${
                    isActive ? "text-gold" : "text-white hover:text-gold"
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-body text-xs tracking-[0.2em] text-white/35">
                  0{idx + 1}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="space-y-4 border-t border-white/10 pt-6">
          <Link
            to="/contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center justify-center rounded-full bg-gold px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-light"
          >
            Book Your Date
          </Link>
          <div className="flex items-center justify-between text-xs text-white/65">
            <a href={`tel:+${business.intlPhone}`} className="inline-flex items-center gap-2 hover:text-gold">
              <Phone size={14} className="text-gold" /> +91 {business.phone}
            </a>
            <a
              href={business.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
            >
              @pixel_pioneer1901
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
