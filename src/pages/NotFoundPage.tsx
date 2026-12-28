import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Seo from "../components/Seo";

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[75svh] items-center justify-center bg-obsidian px-5 pt-28 text-center text-white">
      <Seo
        title="Page Not Found"
        description="The requested page could not be found on Pixel Pioneer Photography."
        noIndex
      />
      <div className="max-w-lg">
        <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">404</p>
        <h1 className="mt-4 font-display text-5xl font-medium sm:text-6xl">
          Frame not found
        </h1>
        <p className="mt-4 text-base text-white/65">
          The page you’re looking for may have moved or been retired from our gallery.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-light"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-white uppercase transition hover:border-gold hover:text-gold"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
