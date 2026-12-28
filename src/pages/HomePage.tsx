import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  MessageCircle,
  Quote,
  Sparkles,
} from "lucide-react";
import {
  business,
  galleryItems,
  heroMedia,
  maharashtraHighlights,
  processSteps,
  serviceCities,
  services,
  stats,
  testimonials,
} from "../data";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Lightbox from "../components/Lightbox";
import Seo from "../components/Seo";

const whatsapp = `https://wa.me/${business.intlPhone}`;
const featuredGallery = galleryItems.filter((item) => item.featured).slice(0, 6);

const marqueeWords = [
  "Weddings",
  "Pre-Wedding Films",
  "Maternity",
  "Newborn & Baby",
  "Editorial Portraits",
  "4K Videography",
  "Indoor & Outdoor",
  "Candid Stories",
];

export default function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <Seo
        title="Pixel Pioneer Photography — Wedding & Portrait Studio"
        description="Editorial Maharashtrian wedding, pre-wedding, maternity, baby shoots, portraits, and 4K videography across Pune, Mumbai, Nashik, Kolhapur, Mahabaleshwar & Konkan."
        keywords="wedding photographer Maharashtra, Marathi wedding photography, Pune wedding photographer, Mumbai pre-wedding shoot, Mahabaleshwar pre-wedding, maternity shoot, baby shoot, 4K videography"
      />
      {/* ── FULL-BLEED CINEMATIC HERO ── */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-obsidian text-white sm:items-center">
        {/* Background photograph */}
        <div className="absolute inset-0">
          <img
            src={heroMedia.src}
            alt={heroMedia.alt}
            fetchPriority="high"
            className="h-full w-full object-cover object-[72%_30%] lg:object-center animate-ken-burns"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/58 to-obsidian/30"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/50"
          />
          <div aria-hidden className="film-grain absolute inset-0 opacity-60" />
        </div>

        {/* Subtle editorial viewfinder corners */}
        <div aria-hidden className="pointer-events-none absolute inset-6 hidden sm:block lg:inset-10">
          <span className="absolute left-0 top-0 h-10 w-10 border-l border-t border-gold/45" />
          <span className="absolute right-0 top-0 h-10 w-10 border-r border-t border-gold/45" />
          <span className="absolute bottom-0 left-0 h-10 w-10 border-b border-l border-gold/45" />
          <span className="absolute bottom-0 right-0 h-10 w-10 border-b border-r border-gold/45" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 md:pb-24 lg:px-10">
          <div className="max-w-3xl animate-fade-up">
            <span className="eyebrow text-gold">Maharashtra, India · Editorial Studio</span>
            <h1 className="mt-6 text-[clamp(2.85rem,7.2vw,6.15rem)] font-medium leading-[0.98] tracking-tight text-white">
              Moments held in{" "}
              <em className="font-normal italic text-gold-light">timeless</em> light
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Pixel Pioneer Photography crafts evocative wedding chronicles, intimate pre-wedding
              stories, serene maternity &amp; baby portraits, and 4K cinema — indoors or under open
              skies.
            </p>

            <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-4 text-xs font-semibold tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-light"
              >
                Explore Portfolio <ArrowRight size={15} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/35 bg-white/5 px-7 py-4 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-sm transition hover:border-gold hover:bg-gold/15 hover:text-gold-light"
              >
                Book Your Date
              </Link>
            </div>
          </div>

          {/* Bottom metadata bar */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-6 text-[11px] tracking-[0.22em] text-white/55 uppercase">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>Wedding · Pre-Wedding</span>
              <span aria-hidden className="hidden text-gold sm:inline">•</span>
              <span>Maternity · Baby</span>
              <span aria-hidden className="hidden text-gold sm:inline">•</span>
              <span>Photo &amp; 4K Cinema</span>
            </div>
            <a
              href="#stats"
              className="inline-flex items-center gap-2 text-white/70 transition hover:text-gold"
            >
              Scroll to discover
              <ArrowDown size={14} className="animate-float-slow text-gold" />
            </a>
          </div>
        </div>
      </section>

      {/* ── MARQUEE RIBBON ── */}
      <div className="overflow-hidden border-y border-white/10 bg-charcoal py-4 text-gold/85">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {[...marqueeWords, ...marqueeWords].map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="inline-flex items-center gap-10 font-display text-xl italic tracking-wide sm:text-2xl"
            >
              {word}
              <Sparkles size={13} className="text-gold/50" aria-hidden />
            </span>
          ))}
        </div>
      </div>

      {/* ── STUDIO STATS ── */}
      <section id="stats" className="bg-obsidian px-5 py-16 text-white sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 80}>
              <div className="border-l border-gold/40 pl-5">
                <p className="font-display text-4xl font-medium text-gold sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium tracking-[0.18em] text-white/60 uppercase">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── ACROSS MAHARASHTRA SHOWCASE ── */}
      <section className="bg-charcoal px-5 py-20 text-white sm:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              theme="dark"
              eyebrow="Rooted in Maharashtra"
              title="From Sahyadri peaks to Mumbai shores"
              description="Inspired by the warmth, heritage, and breathtaking landscapes of Maharashtra — crafting unforgettable wedding rituals, bridal portraits, and destination pre-wedding stories."
            />
            <Link
              to="/portfolio?category=Maharashtra"
              className="group inline-flex shrink-0 items-center gap-2 border-b border-gold/50 pb-1.5 text-xs font-semibold tracking-[0.2em] text-gold uppercase transition hover:border-gold hover:text-gold-light"
            >
              See Maharashtra Stories
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {maharashtraHighlights.map((spot, idx) => (
              <Reveal key={spot.id} delay={idx * 85}>
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-obsidian transition duration-300 hover:border-gold/50">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={spot.src}
                      alt={spot.alt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover ${spot.position ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <span className="text-[10px] font-semibold tracking-[0.22em] text-gold uppercase">
                        {spot.location}
                      </span>
                      <h3 className="mt-1.5 font-display text-2xl font-medium text-white">
                        {spot.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/65">{spot.subtitle}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Cities ribbon */}
          <div className="mt-12 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-8">
            <span className="mr-2 text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">
              Serving:
            </span>
            {serviceCities.map((city) => (
              <span
                key={city}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/75"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED EDITORIAL GALLERY ── */}
      <section className="bg-ivory px-5 py-20 sm:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected Stories"
              title="Frames that stay with you forever"
              description="A curated glimpse across weddings, intimate pre-wedding tales, quiet maternity glow, newborn wonder, and editorial portraits."
            />
            <Link
              to="/portfolio"
              className="group inline-flex shrink-0 items-center gap-2 border-b border-ink/30 pb-1.5 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition hover:border-gold hover:text-gold"
            >
              View Full Gallery
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {featuredGallery.map((item, idx) => {
              const spanClass =
                idx === 0
                  ? "sm:col-span-2 lg:col-span-7 aspect-[16/10]"
                  : idx === 1
                    ? "lg:col-span-5 aspect-[4/5] lg:aspect-auto"
                    : idx === 2
                      ? "lg:col-span-4 aspect-[4/5]"
                      : idx === 3
                        ? "lg:col-span-4 aspect-[4/5]"
                        : idx === 4
                          ? "lg:col-span-4 aspect-[4/5]"
                          : "sm:col-span-2 lg:col-span-12 aspect-[16/10] sm:aspect-[2/1] lg:aspect-[19/8]";

              return (
                <Reveal key={item.id} delay={(idx % 3) * 90} className={spanClass}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative block h-full w-full overflow-hidden rounded-sm bg-charcoal text-left cursor-pointer"
                    aria-label={`Open ${item.title} in fullscreen lightbox`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[50%_28%] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                    />
                    <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-obsidian/50 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                      <Maximize2 size={15} />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                      <span className="text-[10px] font-semibold tracking-[0.24em] text-gold uppercase">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-2xl font-medium text-white sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/65">{item.location}</p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SERVICES SHOWCASE ── */}
      <section className="bg-obsidian px-5 py-20 text-white sm:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              theme="dark"
              eyebrow="What We Capture"
              title="Crafted for every chapter"
              description="From grand multi-day wedding celebrations to quiet studio sessions, every shoot receives bespoke lighting, direction, and color grading."
            />
            <Link
              to="/services"
              className="group inline-flex shrink-0 items-center gap-2 border-b border-gold/50 pb-1.5 text-xs font-semibold tracking-[0.2em] text-gold uppercase transition hover:border-gold hover:text-gold-light"
            >
              All Services &amp; Details
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, idx) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.id} delay={(idx % 3) * 80}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-charcoal transition duration-300 hover:border-gold/50">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent"
                      />
                      <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-gold backdrop-blur-sm">
                        <Icon size={18} strokeWidth={1.6} />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <span className="text-[10px] font-semibold tracking-[0.24em] text-gold uppercase">
                        0{idx + 1} · {service.tagline}
                      </span>
                      <h3 className="mt-2 font-display text-3xl font-medium text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">
                        {service.text}
                      </p>
                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                        <Link
                          to={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold uppercase transition hover:text-gold-light"
                        >
                          Enquire Now <ArrowRight size={14} />
                        </Link>
                        <Link
                          to={`/services#${service.id}`}
                          className="text-xs text-white/45 transition hover:text-white"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── OUR APPROACH / PROCESS ── */}
      <section className="bg-cream px-5 py-20 sm:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="The Experience"
            title="From first hello to heirloom prints"
            description="A thoughtful, unhurried workflow designed so you feel completely at ease in front of the lens."
          />

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 90}>
                <div className="relative h-full rounded-sm border border-ink/10 bg-ivory p-7 transition hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg hover:shadow-black/5">
                  <span className="font-display text-5xl font-medium text-gold/70">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-ivory px-5 py-20 sm:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="Kind Words"
            title="Loved by couples &amp; families"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <Reveal key={t.name} delay={idx * 100}>
                <blockquote className="flex h-full flex-col justify-between rounded-sm border border-ink/10 bg-white p-8 shadow-sm shadow-black/[0.03]">
                  <div>
                    <Quote size={28} className="text-gold/60" strokeWidth={1.5} aria-hidden />
                    <p className="mt-5 font-display text-xl italic leading-relaxed text-ink">
                      “{t.quote}”
                    </p>
                  </div>
                  <footer className="mt-8 border-t border-ink/10 pt-4">
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="mt-0.5 text-xs tracking-[0.16em] text-gold uppercase">
                      {t.shoot}
                    </p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FULL-BLEED BOOKING CTA ── */}
      <section className="relative overflow-hidden bg-charcoal px-5 py-24 text-center text-white sm:px-8 md:py-32 lg:px-10">
        <img
          src={services[1]?.image ?? heroMedia.src}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/80"
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="eyebrow justify-center text-gold">Reserve Your Date</span>
          <h2 className="mt-5 text-[clamp(2.3rem,5vw,4.25rem)] font-medium leading-[1.06]">
            Let’s create photographs you’ll treasure for decades
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Share your occasion, preferred date, and vision — we’ll tailor a photography and cinema
            plan built around your story.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-xs font-semibold tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-light"
            >
              Book a Consultation <ArrowRight size={15} />
            </Link>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 py-4 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-sm transition hover:border-gold hover:text-gold-light"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Lightbox
        items={featuredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
