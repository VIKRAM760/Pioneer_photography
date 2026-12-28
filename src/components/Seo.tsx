import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { business } from "../data";

interface SeoProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, "") ||
  "https://pioneerphotographer.vercel.app";

function setMetaTag(selector: string, attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export default function Seo({
  title,
  description,
  keywords,
  image = "/og-image.jpg",
  noIndex = false,
  structuredData,
}: SeoProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title.includes(business.name)
      ? title
      : `${title} | ${business.name}`;
    const origin = SITE_URL;
    const canonicalUrl = `${origin}${pathname === "/" ? "/" : pathname.replace(/\/+$/, "")}`;
    const absoluteImage = image.startsWith("http") ? image : `${origin}${image}`;

    document.title = fullTitle;

    setMetaTag('meta[name="description"]', "name", "description", description);
    if (keywords) {
      setMetaTag('meta[name="keywords"]', "name", "keywords", keywords);
    }
    setMetaTag(
      'meta[name="robots"]',
      "name",
      "robots",
      noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large"
    );

    setCanonical(canonicalUrl);

    // Open Graph
    setMetaTag('meta[property="og:type"]', "property", "og:type", "website");
    setMetaTag('meta[property="og:site_name"]', "property", "og:site_name", business.name);
    setMetaTag('meta[property="og:locale"]', "property", "og:locale", "en_IN");
    setMetaTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMetaTag('meta[property="og:description"]', "property", "og:description", description);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag('meta[property="og:image"]', "property", "og:image", absoluteImage);

    // Twitter Card
    setMetaTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMetaTag('meta[name="twitter:image"]', "name", "twitter:image", absoluteImage);

    // Route-specific JSON-LD structured data (e.g. FAQPage on Contact)
    const scriptId = "route-json-ld";
    const existingScript = document.getElementById(scriptId);
    if (structuredData) {
      const script = existingScript ?? document.createElement("script");
      script.id = scriptId;
      script.setAttribute("type", "application/ld+json");
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    return () => {
      const leftover = document.getElementById(scriptId);
      if (leftover && structuredData) leftover.remove();
    };
  }, [title, description, keywords, image, noIndex, structuredData, pathname]);

  return null;
}
