import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Maximize2, MapPin } from "lucide-react";
import { galleryCategories, galleryItems, type GalleryCategory } from "../data";
import SectionHeading from "../components/SectionHeading";
import Lightbox from "../components/Lightbox";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

export default function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get("category") as GalleryCategory | null;
  const activeCategory: GalleryCategory =
    paramCategory && galleryCategories.includes(paramCategory) ? paramCategory : "All";
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const selectCategory = (category: GalleryCategory) => {
    setLightboxIndex(null);
    if (category === "All") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return galleryItems;
    return galleryItems.filter(
      (item) => item.category === activeCategory || item.tags?.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <>
      <Seo
        title={
          activeCategory === "All"
            ? "Portfolio — Maharashtra Weddings, Portraits & Films"
            : `${activeCategory} Portfolio — Maharashtra Photography`
        }
        description="Explore Pixel Pioneer Photography's gallery across Maharashtrian weddings, pre-wedding shoots, Sahyadri hills, Mumbai twilight, maternity glow, newborn sessions, and portraits."
        keywords="photography portfolio Maharashtra, Marathi bride photos, Sahyadri pre-wedding photos, Marine Drive portraits, wedding gallery Pune Mumbai"
      />
      {/* Header Banner */}
      <section className="bg-obsidian px-5 pb-16 pt-32 text-white sm:px-8 md:pt-40 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            as="h1"
            theme="dark"
            eyebrow="Portfolio"
            title="A gallery of honest emotion &amp; craft"
            description="Browse our curated selection across weddings, pre-weddings, maternity, newborn sessions, portraits, and behind-the-scenes cinema. Select any frame to inspect in fullscreen."
          />

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {galleryCategories.map((category) => {
              const active = activeCategory === category;
              const count =
                category === "All"
                  ? galleryItems.length
                  : galleryItems.filter(
                      (g) => g.category === category || g.tags?.includes(category)
                    ).length;

              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => selectCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase transition cursor-pointer ${
                    active
                      ? "border-gold bg-gold text-obsidian"
                      : "border-white/20 bg-white/5 text-white/75 hover:border-gold/60 hover:text-white"
                  }`}
                >
                  <span>{category}</span>
                  <span className={`text-[10px] ${active ? "text-obsidian/70" : "text-white/40"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="bg-ivory px-5 py-16 sm:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {filteredItems.length === 0 ? (
            <p className="py-20 text-center text-stone">No photographs found in this category.</p>
          ) : (
            <div className="editorial-masonry">
              {filteredItems.map((item, idx) => (
                <Reveal key={item.id} delay={(idx % 3) * 60}>
                  <figure className="group relative overflow-hidden rounded-sm bg-charcoal shadow-sm shadow-black/10">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`View ${item.title} fullscreen`}
                      className="block w-full text-left cursor-pointer"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-obsidian/60 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                        <Maximize2 size={15} />
                      </span>
                      <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="text-[10px] font-semibold tracking-[0.22em] text-gold uppercase">
                          {item.category}
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-medium text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-white/70">
                          <MapPin size={12} className="text-gold" /> {item.location}
                        </p>
                      </figcaption>
                    </button>
                  </figure>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
