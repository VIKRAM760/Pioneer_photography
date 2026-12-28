import { Link } from "react-router-dom";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { collections, services } from "../data";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services — Wedding, Pre-wedding, Maternity, Baby & 4K Video"
        description="Discover photography and 4K videography services by Pixel Pioneer Photography: Maharashtrian weddings, pre-wedding shoots, maternity, newborn Barse shoots, indoor studio & outdoor sessions."
        keywords="wedding photography packages Maharashtra, pre-wedding shoot services Pune Mumbai, maternity photography Nashik, newborn baby shoot, cinematic wedding videography"
      />
      {/* Header */}
      <section className="bg-obsidian px-5 pb-16 pt-32 text-white sm:px-8 md:pt-40 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            as="h1"
            theme="dark"
            eyebrow="Our Services"
            title="Photography &amp; cinema tailored to you"
            description="Every occasion carries its own rhythm, light, and emotion. Explore our dedicated specialties across indoor studio setups and natural outdoor locations."
          />

          {/* Quick jump pills */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium tracking-[0.14em] text-white/75 uppercase transition hover:border-gold hover:text-gold"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Service Showcases */}
      <section className="bg-ivory px-5 py-20 sm:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-24 md:space-y-32">
          {services.map((service, idx) => {
            const Icon = service.icon;
            const reversed = idx % 2 === 1;

            return (
              <article
                id={service.id}
                key={service.id}
                className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <Reveal
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="group relative overflow-hidden rounded-sm bg-charcoal shadow-xl shadow-black/10">
                    <div className="aspect-[4/3] overflow-hidden sm:aspect-[5/4]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-4 border border-white/25"
                    />
                  </div>
                </Reveal>

                <Reveal
                  delay={100}
                  className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                >
                  <div className="inline-flex items-center gap-3 text-gold">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
                      <Icon size={18} strokeWidth={1.6} />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.22em] uppercase">
                      0{idx + 1} · {service.tagline}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.08] text-ink">
                    {service.title}
                  </h2>

                  <p className="mt-5 text-base leading-relaxed text-stone">
                    {service.text}
                  </p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink/85"
                      >
                        <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-wrap items-center gap-5">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition hover:bg-gold hover:text-obsidian"
                    >
                      Enquire for {service.title} <ArrowRight size={14} />
                    </Link>
                    <span className="text-xs font-medium tracking-wider text-stone uppercase">
                      {service.duration}
                    </span>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* Tailored Collections */}
      <section className="bg-obsidian px-5 py-20 text-white sm:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            theme="dark"
            align="center"
            eyebrow="Tailored Collections"
            title="Curated coverage built around your day"
            description="Every wedding and family session is unique. Choose a starting tier below and we will send a customized quote based on your schedule and locations."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {collections.map((plan, idx) => (
              <Reveal key={plan.name} delay={idx * 90}>
                <div
                  className={`flex h-full flex-col rounded-sm border p-8 transition ${
                    plan.featured
                      ? "border-gold bg-gradient-to-b from-graphite to-charcoal shadow-2xl shadow-gold/10"
                      : "border-white/12 bg-charcoal hover:border-gold/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[0.24em] text-gold uppercase">
                      {plan.tag}
                    </span>
                    {plan.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1 text-[10px] font-semibold tracking-wider text-gold uppercase">
                        <Sparkles size={11} /> Most Requested
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-medium text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/60">{plan.idealFor}</p>

                  <div className="my-7 h-px bg-white/10" />

                  <ul className="flex-1 space-y-3.5 text-sm text-white/80">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/contact?service=${encodeURIComponent(plan.name)}`}
                    className={`mt-9 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition ${
                      plan.featured
                        ? "bg-gold text-obsidian hover:bg-gold-light"
                        : "border border-white/25 text-white hover:border-gold hover:text-gold"
                    }`}
                  >
                    Request Custom Quote <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
