import { Link } from "react-router-dom";
import { Aperture, ArrowRight, Camera, Film, Sun } from "lucide-react";
import { aboutMedia, studioValues } from "../data";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

const craftPillars = [
  {
    icon: Sun,
    title: "Natural & Sculpted Lighting",
    text: "Whether chasing golden hour across open fields or shaping soft studio Rembrandt light, illumination guides the mood of every frame.",
  },
  {
    icon: Camera,
    title: "Full-Frame Optics",
    text: "Fast prime lenses and color-accurate mirrorless bodies preserve delicate skin tones, crisp eye focus, and rich cinematic depth.",
  },
  {
    icon: Film,
    title: "Editorial Color Grading",
    text: "Every gallery is individually hand-graded with timeless, film-inspired warmth rather than passing presets.",
  },
  {
    icon: Aperture,
    title: "Calm, Guided Direction",
    text: "Unposed candid moments blended effortlessly with gentle guidance so even camera-shy clients feel natural and radiant.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Our Studio — Photography Rooted in Maharashtra"
        description="Meet Pixel Pioneer Photography — dedicated to natural & sculpted lighting, full-frame optics, editorial color grading, and timeless wedding & family storytelling across Maharashtra."
        keywords="about Pixel Pioneer Photography, photography studio Maharashtra, indoor outdoor photographer Pune Mumbai"
      />
      {/* Hero */}
      <section className="bg-obsidian px-5 pb-20 pt-32 text-white sm:px-8 md:pt-40 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              as="h1"
              theme="dark"
              eyebrow="About Pixel Pioneer · Maharashtra"
              title="Stories told with patience, light &amp; soul"
              description="Rooted in Maharashtra, India, we photograph the fleeting expressions, sacred rituals, and joyful celebrations families return to decade after decade."
            />
            <p className="mt-6 text-base leading-relaxed text-white/65">
              Pixel Pioneer Photography began with a simple belief: truly memorable photographs
              never feel forced. They feel like stepping back into the warmth, laughter, and magic
              of the exact moment it happened.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/65">
              From intimate maternity mornings and cozy newborn nurseries to grand wedding
              processions and sunlit pre-wedding films, our studio brings artistic eye and calm
              professionalism to every shoot — indoors or outdoors.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-light"
              >
                Explore Our Work <ArrowRight size={15} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-white uppercase transition hover:border-gold hover:text-gold"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <Reveal className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative overflow-hidden rounded-sm">
                <img
                  src={aboutMedia.portrait}
                  alt={aboutMedia.portraitAlt}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <div
                aria-hidden
                className="absolute -bottom-5 -left-5 -z-10 hidden h-full w-full rounded-sm border border-gold/40 sm:block"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Studio Atmosphere Split */}
      <section className="bg-ivory px-5 py-20 sm:px-8 md:py-28 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm shadow-xl shadow-black/10">
              <img
                src={aboutMedia.studio}
                alt={aboutMedia.studioAlt}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <span className="eyebrow text-gold">Indoor &amp; Outdoor</span>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.08] text-ink">
              A controlled studio sanctuary &amp; open-sky freedom
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone">
              Our studio environment is thoughtfully prepared with softboxes, warm textured
              backdrops, and climate-controlled comfort — ideal for newborns, maternity portraits,
              and refined business headshots.
            </p>
            <p className="mt-4 text-base leading-relaxed text-stone">
              When your story calls for open horizons, heritage architecture, or glowing sunset
              gardens, we pack our portable lighting and cinema rigs and travel right to your
              chosen location.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Craft Pillars */}
      <section className="bg-cream px-5 py-20 sm:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="Our Craft"
            title="Technical precision meets artistic warmth"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {craftPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 80}>
                  <div className="h-full rounded-sm border border-ink/10 bg-ivory p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                      <Icon size={20} strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone">{pillar.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-obsidian px-5 py-20 text-white sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-3">
            {studioValues.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 90}>
                <div className="border-t border-gold/40 pt-6">
                  <span className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-medium text-white">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
