import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, MapPin, Aperture, X } from "lucide-react";
import { Link } from "react-router-dom";
import type { GalleryItem } from "../data";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const item = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, items.length, onNavigate, onClose]);

  if (activeIndex === null || !item) {
    return <dialog ref={dialogRef} className="lightbox-dialog" />;
  }

  const prev = () => onNavigate((activeIndex - 1 + items.length) % items.length);
  const next = () => onNavigate((activeIndex + 1) % items.length);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-dialog"
      aria-label={`Viewing photograph: ${item.title}`}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onClose={onClose}
    >
      <div
        className="relative flex h-full w-full flex-col justify-between p-4 text-white sm:p-6 md:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs tracking-[0.22em] text-white/70 uppercase">
            <span className="text-gold font-semibold">{item.category}</span>
            <span aria-hidden>·</span>
            <span>
              {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-gold hover:bg-gold hover:text-obsidian cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Main image area */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center py-4">
          {items.length > 1 && (
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photograph"
              className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-white backdrop-blur-md transition hover:border-gold hover:bg-gold hover:text-obsidian sm:h-12 sm:w-12 cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          <figure className="flex max-h-full max-w-5xl flex-col items-center justify-center px-12 sm:px-16">
            <img
              key={item.id}
              src={item.src}
              alt={item.alt}
              className="max-h-[68vh] w-auto rounded-sm object-contain shadow-2xl shadow-black/60"
            />
          </figure>

          {items.length > 1 && (
            <button
              type="button"
              onClick={next}
              aria-label="Next photograph"
              className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-white backdrop-blur-md transition hover:border-gold hover:bg-gold hover:text-obsidian sm:h-12 sm:w-12 cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {/* Bottom caption */}
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-display text-2xl font-medium tracking-wide text-white sm:text-3xl">
              {item.title}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-white/65">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-gold" /> {item.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Aperture size={13} className="text-gold" /> {item.camera}
              </span>
            </div>
          </div>
          <Link
            to={`/contact?service=${encodeURIComponent(item.serviceTitle)}`}
            onClick={onClose}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-gold bg-gold px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-obsidian uppercase transition hover:bg-gold-light"
          >
            Book Similar Shoot
          </Link>
        </div>
      </div>
    </dialog>
  );
}
