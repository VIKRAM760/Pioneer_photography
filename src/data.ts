import {
  Baby,
  Camera,
  Gem,
  Heart,
  HeartHandshake,
  Sun,
  Video,
  type LucideIcon,
} from "lucide-react";

import heroWedding from "./assets/images/hero-wedding.jpg";
import weddingCeremony from "./assets/images/wedding-ceremony.jpg";
import weddingTwilight from "./assets/images/wedding-twilight.jpg";
import weddingDetails from "./assets/images/wedding-details.jpg";
import preweddingSunset from "./assets/images/prewedding-sunset.jpg";
import preweddingCandid from "./assets/images/prewedding-candid.jpg";
import maternityPortrait from "./assets/images/maternity-portrait.jpg";
import babyShoot from "./assets/images/baby-shoot.jpg";
import videographyCinema from "./assets/images/videography-cinema.jpg";
import indoorOutdoorPortrait from "./assets/images/indoor-outdoor-portrait.jpg";
import aboutPhotographer from "./assets/images/about-photographer.png";
import studioEditorial from "./assets/images/studio-editorial.jpg";
import familyOutdoor from "./assets/images/family-outdoor.jpg";

// Authentic Maharashtra, India photography
import mhMarathiBride from "./assets/images/mh-marathi-bride.jpg";
import mhSahyadriSunset from "./assets/images/mh-sahyadri-sunset.jpg";
import mhMarineDrive from "./assets/images/mh-marine-drive.jpg";
import mhGatewayMumbai from "./assets/images/mh-gateway-mumbai.jpg";

// Edit your business details here
export const business = {
  name: "Pixel Pioneer Photography",
  region: "Maharashtra, India",
  phone: "9970706420",
  intlPhone: "919970706420",
  email: "priyankachavan612@gmail.com",
  instagram: "https://instagram.com/pixel_pioneer1901",
};

export const heroMedia = {
  src: heroWedding,
  alt: "Bride and groom standing on a heritage courtyard terrace at twilight surrounded by glowing lanterns in Maharashtra",
};

export const aboutMedia = {
  portrait: aboutPhotographer,
  portraitAlt:
    "Pixel Pioneer lead photographer holding a full-frame mirrorless camera in the sunlit Maharashtra studio",
  studio: studioEditorial,
  studioAlt: "Minimalist indoor studio setup with octagonal softbox lighting and tripod camera",
};

export const stats = [
  { value: "500+", label: "Stories Across Maharashtra" },
  { value: "8+", label: "Years Experience" },
  { value: "4K", label: "Cinema & Films" },
  { value: "100%", label: "Hand-Graded Edits" },
];

export interface MaharashtraHighlight {
  id: string;
  title: string;
  location: string;
  subtitle: string;
  src: string;
  alt: string;
  position?: string;
}

export const maharashtraHighlights: MaharashtraHighlight[] = [
  {
    id: "marathi-bride-aarti",
    title: "Tradition & Diya Light",
    location: "Pune · Marathi Bridal",
    subtitle: "Mundavalya, chandrakor bindi & heirloom silk",
    src: mhMarathiBride,
    alt: "Traditional Maharashtrian bride with pearl mundavalya, chandrakor bindi, nath and glowing brass diya aarti plate",
    position: "object-[50%_20%]",
  },
  {
    id: "sahyadri-sunset",
    title: "Sahyadri Golden Hour",
    location: "Mahabaleshwar · Western Ghats",
    subtitle: "Sweeping misty valleys for pre-wedding films",
    src: mhSahyadriSunset,
    alt: "Panoramic golden sunset over misty green Sahyadri mountain ridges in Mahabaleshwar, Maharashtra",
    position: "object-center",
  },
  {
    id: "marine-drive-dusk",
    title: "Queen's Necklace Dusk",
    location: "Marine Drive · Mumbai",
    subtitle: "Iconic coastal promenade portraits at twilight",
    src: mhMarineDrive,
    alt: "Evening twilight view along Marine Drive promenade and skyline in Mumbai, Maharashtra",
    position: "object-center",
  },
  {
    id: "gateway-blue-hour",
    title: "Heritage by the Harbour",
    location: "Gateway of India · Mumbai",
    subtitle: "Timeless architectural framing in blue hour",
    src: mhGatewayMumbai,
    alt: "Gateway of India monument glowing with warm evening lights in Mumbai, Maharashtra",
    position: "object-[50%_35%]",
  },
];

export interface Service {
  id: string;
  title: string;
  tagline: string;
  text: string;
  duration: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export const services: Service[] = [
  {
    id: "wedding",
    title: "Wedding",
    tagline: "Maharashtrian & Royal Weddings",
    text: "From Haldi, Sakhar Puda, and Antarpat rituals to luminous Paithani bridal portraits — documented seamlessly across Pune, Mumbai, Nashik, Kolhapur, and beyond.",
    duration: "Single & Multi-Day",
    icon: Gem,
    image: mhMarathiBride,
    imageAlt: "Traditional Maharashtrian bride holding a glowing diya aarti plate in classic mundavalya and nath",
    highlights: [
      "Candid & traditional ritual coverage",
      "Paithani & Nauvari bridal portraits",
      "Haldi, Mehndi & Saptapadi moments",
      "Heirloom wedding album curation",
    ],
  },
  {
    id: "pre-wedding",
    title: "Pre-wedding",
    tagline: "Romantic Editorial",
    text: "Relaxed, cinematic couple sessions across Sahyadri hilltops, Lonavala mists, Mumbai's iconic skyline, Konkan beaches, or heritage wadas.",
    duration: "Half / Full Day",
    icon: HeartHandshake,
    image: preweddingSunset,
    imageAlt: "Couple walking hand in hand beneath heritage sandstone arches at sunset golden hour",
    highlights: [
      "Maharashtra location & styling guide",
      "Golden hour & twilight lighting",
      "Multiple outfit transitions",
      "Save-the-date highlight set",
    ],
  },
  {
    id: "maternity",
    title: "Maternity",
    tagline: "Serene Portraits",
    text: "Gentle, flattering maternity portraits designed around comfort and calm — honoring the quiet beauty of welcoming new life.",
    duration: "1.5 – 2 Hours",
    icon: Heart,
    image: maternityPortrait,
    imageAlt: "Expectant mother in flowing ivory silk beside an arched sunlit studio window",
    highlights: [
      "Soft window or studio lighting",
      "Solo, partner & family frames",
      "Private, unhurried pace",
      "Delicate natural retouching",
    ],
  },
  {
    id: "baby-shoot",
    title: "Baby shoot",
    tagline: "Newborn & Barse",
    text: "Patient, warm newborn and naming-ceremony (Barse) sessions paced entirely around your little one's comfort, feeding, and nap times.",
    duration: "2 – 3 Hours",
    icon: Baby,
    image: babyShoot,
    imageAlt: "Sleeping newborn baby nestled in a cream knit blanket inside a woven basket",
    highlights: [
      "Warm, baby-safe studio setup",
      "Cozy organic blankets & props",
      "Parents & Barse family portraits",
      "Flexible feeding breaks",
    ],
  },
  {
    id: "videography",
    title: "Videography",
    tagline: "Cinematic 4K Films",
    text: "Story-driven wedding films, highlight teasers, and event reels crafted with gimbal motion, crisp audio, and evocative color grading.",
    duration: "Teaser + Full Film",
    icon: Video,
    image: videographyCinema,
    imageAlt: "Filmmaker operating a cinema camera gimbal capturing a wedding couple at dusk",
    highlights: [
      "4K stabilized cinema capture",
      "Shareable social highlight reel",
      "Full documentary ceremony edit",
      "Licensed soundtrack & sound design",
    ],
  },
  {
    id: "indoor-outdoor",
    title: "Indoor and outdoor",
    tagline: "Studio & Natural Light",
    text: "Sculpted studio lighting setups for timeless controlled portraits, or portable lighting on location across gardens, hills, and coastal horizons.",
    duration: "Flexible Sessions",
    icon: Sun,
    image: familyOutdoor,
    imageAlt: "Joyful family lifting their laughing toddler in a sunlit golden-hour meadow",
    highlights: [
      "Climate-controlled indoor studio",
      "Seamless backdrops & softboxes",
      "Travel across Maharashtra",
      "Golden-hour natural aesthetics",
    ],
  },
  {
    id: "professional-photography",
    title: "Professional photography",
    tagline: "Portraits & Events",
    text: "Polished editorial portraits, milestone gatherings, brand campaigns, and corporate headshots executed with magazine-level attention to detail.",
    duration: "Hourly / Half Day",
    icon: Camera,
    image: indoorOutdoorPortrait,
    imageAlt: "Editorial studio portrait lit with sculpted warm Rembrandt softbox light",
    highlights: [
      "Individual & executive portraits",
      "Private parties & celebrations",
      "Brand & lifestyle imagery",
      "Fast online gallery delivery",
    ],
  },
];

export type GalleryCategory =
  | "All"
  | "Maharashtra"
  | "Wedding"
  | "Pre-wedding"
  | "Maternity"
  | "Baby"
  | "Videography"
  | "Portraits";

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Maharashtra",
  "Wedding",
  "Pre-wedding",
  "Maternity",
  "Baby",
  "Videography",
  "Portraits",
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  serviceTitle: string;
  location: string;
  camera: string;
  src: string;
  alt: string;
  featured?: boolean;
  tags?: string[];
}

export const galleryItems: GalleryItem[] = [
  {
    id: "marathi-bride-aarti",
    title: "Tradition & Diya Light",
    category: "Wedding",
    serviceTitle: "Wedding",
    location: "Pune, Maharashtra",
    camera: "85mm · f/1.8 · ISO 400",
    src: mhMarathiBride,
    alt: "Traditional Maharashtrian bride wearing pearl mundavalya, chandrakor bindi and nath holding a glowing diya aarti plate",
    featured: true,
    tags: ["Maharashtra"],
  },
  {
    id: "sahyadri-sunset",
    title: "Sahyadri Golden Horizon",
    category: "Maharashtra",
    serviceTitle: "Pre-wedding",
    location: "Mahabaleshwar, Maharashtra",
    camera: "24mm · f/5.6 · ISO 100",
    src: mhSahyadriSunset,
    alt: "Panoramic golden sunset over misty green Sahyadri mountain ridges in Mahabaleshwar, Maharashtra",
    featured: true,
    tags: ["Maharashtra"],
  },
  {
    id: "petal-shower",
    title: "Under a Shower of Akshata & Petals",
    category: "Wedding",
    serviceTitle: "Wedding",
    location: "Kolhapur, Maharashtra",
    camera: "85mm · f/1.4 · ISO 800",
    src: weddingCeremony,
    alt: "Joyful bride and groom laughing amid falling rose and marigold petals",
    featured: true,
    tags: ["Maharashtra"],
  },
  {
    id: "marine-drive-dusk",
    title: "Twilight at Queen's Necklace",
    category: "Maharashtra",
    serviceTitle: "Pre-wedding",
    location: "Marine Drive, Mumbai",
    camera: "35mm · f/4.0 · ISO 200",
    src: mhMarineDrive,
    alt: "Evening twilight view along Marine Drive promenade and skyline in Mumbai, Maharashtra",
    featured: true,
    tags: ["Maharashtra"],
  },
  {
    id: "first-slumber",
    title: "Soft First Slumber",
    category: "Baby",
    serviceTitle: "Baby shoot",
    location: "Newborn Studio, Pune",
    camera: "50mm · f/1.4 · ISO 250",
    src: babyShoot,
    alt: "Peaceful newborn baby sleeping on cream knit wool in a woven basket",
    featured: true,
  },
  {
    id: "golden-arches",
    title: "Golden Hour by the Arches",
    category: "Pre-wedding",
    serviceTitle: "Pre-wedding",
    location: "Nashik Heritage Estate",
    camera: "35mm · f/1.4 · ISO 100",
    src: preweddingSunset,
    alt: "Couple walking hand in hand past sandstone arches during sunset",
    featured: true,
  },
  {
    id: "gateway-blue-hour",
    title: "Gateway at Blue Hour",
    category: "Maharashtra",
    serviceTitle: "Indoor and outdoor",
    location: "Gateway of India, Mumbai",
    camera: "50mm · f/2.8 · ISO 400",
    src: mhGatewayMumbai,
    alt: "Gateway of India monument illuminated in warm amber against twilight sky in Mumbai, Maharashtra",
    tags: ["Maharashtra"],
  },
  {
    id: "royal-twilight",
    title: "Twilight Vows at the Courtyard",
    category: "Wedding",
    serviceTitle: "Wedding",
    location: "Heritage Wada, Pune",
    camera: "50mm · f/1.2 · ISO 640",
    src: weddingTwilight,
    alt: "Bride and groom framed under warm twilight lanterns on a heritage courtyard",
    tags: ["Maharashtra"],
  },
  {
    id: "grace-waiting",
    title: "Quiet Morning Glow",
    category: "Maternity",
    serviceTitle: "Maternity",
    location: "Natural Light Studio",
    camera: "85mm · f/1.8 · ISO 200",
    src: maternityPortrait,
    alt: "Expectant mother cradling her baby bump beside an arched window",
  },
  {
    id: "sculpted-light",
    title: "Chiaroscuro Portrait Study",
    category: "Portraits",
    serviceTitle: "Professional photography",
    location: "Pixel Pioneer Studio",
    camera: "85mm · f/1.4 · ISO 160",
    src: indoorOutdoorPortrait,
    alt: "Fine-art portrait in warm Rembrandt softbox lighting against dark backdrop",
  },
  {
    id: "twilight-dance",
    title: "Dancing Beneath Warm Lights",
    category: "Pre-wedding",
    serviceTitle: "Pre-wedding",
    location: "Lonavala Garden Courtyard",
    camera: "50mm · f/1.2 · ISO 1250",
    src: preweddingCandid,
    alt: "Candid couple dancing and laughing beneath warm Edison string lights at twilight",
  },
  {
    id: "heirloom-details",
    title: "Silk, Mogra & Antique Gold",
    category: "Wedding",
    serviceTitle: "Wedding",
    location: "Bridal Suite, Satara",
    camera: "50mm Macro · f/2.8 · ISO 200",
    src: weddingDetails,
    alt: "Overhead flatlay of bridal bangles, kundan earrings, rings, jasmine, and rose petals",
  },
  {
    id: "cinema-craft",
    title: "Chasing the Evening Light",
    category: "Videography",
    serviceTitle: "Videography",
    location: "Chhatrapati Sambhajinagar",
    camera: "Cinema Gimbal · 4K 24fps",
    src: videographyCinema,
    alt: "Filmmaker capturing a wedding couple on a gimbal camera rig at dusk",
  },
  {
    id: "meadow-laughter",
    title: "Sunlit Family Laughter",
    category: "Portraits",
    serviceTitle: "Indoor and outdoor",
    location: "Panchgani Plateau, Maharashtra",
    camera: "50mm · f/1.8 · ISO 160",
    src: familyOutdoor,
    alt: "Parents lifting their laughing toddler in a warm golden-hour meadow",
    tags: ["Maharashtra"],
  },
  {
    id: "studio-sanctuary",
    title: "Inside the Light Room",
    category: "Portraits",
    serviceTitle: "Indoor and outdoor",
    location: "Pixel Pioneer Studio",
    camera: "35mm · f/2.0 · ISO 400",
    src: studioEditorial,
    alt: "Studio photography space with octagonal softbox and charcoal backdrop",
  },
  {
    id: "behind-the-lens",
    title: "The Eye Behind the Frame",
    category: "Portraits",
    serviceTitle: "Professional photography",
    location: "Studio Portrait Room",
    camera: "50mm · f/1.4 · ISO 200",
    src: aboutPhotographer,
    alt: "Photographer holding a mirrorless camera inside a sunlit fine-art studio",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Story & Consultation",
    description:
      "We discuss your date, venues across Maharashtra, mood board, and outfits so every frame feels intentional and personal.",
  },
  {
    number: "02",
    title: "The Shoot Day",
    description:
      "Relaxed direction paired with attentive documentary observation — capturing every ritual, laugh, and quiet glance.",
  },
  {
    number: "03",
    title: "Curation & Grading",
    description:
      "Every selected image and film clip is meticulously culled, color-graded, and refined with timeless, film-inspired warmth.",
  },
  {
    number: "04",
    title: "Timeless Delivery",
    description:
      "Receive a crisp private online gallery for sharing with family everywhere, plus optional archival prints and custom albums.",
  },
];

export const testimonials = [
  {
    quote:
      "Pixel Pioneer captured our Maharashtrian wedding rituals — from Haldi and Antarpat to the Paithani bridal portraits — with such warmth and grace.",
    name: "Sayali & Omkar",
    shoot: "Maharashtrian Wedding · Pune",
  },
  {
    quote:
      "They made our maternity and newborn Barse sessions feel so calm and unhurried. Every photograph glows with genuine emotion.",
    name: "Ketaki & Rohan",
    shoot: "Maternity & Baby Shoot · Nashik",
  },
  {
    quote:
      "From sunrise in the Sahyadri hills to golden hour in Mumbai, our pre-wedding photos look straight out of a magazine.",
    name: "Gauri & Prathamesh",
    shoot: "Pre-Wedding Session · Mahabaleshwar",
  },
];

export const collections = [
  {
    tag: "Essential",
    name: "Portrait & Milestone",
    idealFor: "Ideal for maternity, baby shoots, Barse, studio portraits, or intimate gatherings.",
    featured: false,
    features: [
      "Up to 3 hours indoor or outdoor",
      "Artistic lighting & gentle posing guidance",
      "Curated high-resolution edited gallery",
      "Private online download link for family",
    ],
  },
  {
    tag: "Signature",
    name: "Wedding Chronicle",
    idealFor: "Complete candid + traditional photo & film coverage for your wedding celebrations.",
    featured: true,
    features: [
      "Full-day multi-camera photo & 4K video",
      "Haldi, ritual & Paithani bridal portraits",
      "Cinematic highlight reel & full film edit",
      "Hand-graded gallery & custom album design",
    ],
  },
  {
    tag: "Editorial",
    name: "Pre-Wedding & Cinema",
    idealFor: "Designed for couples shooting across Sahyadri hills, Mumbai, Pune, or Konkan coast.",
    featured: false,
    features: [
      "Half or full-day outdoor location shoot",
      "Wardrobe & golden-hour timing guide",
      "Editorial photo set + save-the-date teaser",
      "Optional twilight lighting & gimbal film",
    ],
  },
];

export const studioValues = [
  {
    title: "Authenticity First",
    text: "Real laughter, family blessings, and fleeting tenderness always outshine stiff poses. We protect the genuine rhythm of your day.",
  },
  {
    title: "Rooted in Craft",
    text: "From traditional Maharashtrian silk textures to moody twilight skies, rich tones ensure your photos feel classic twenty years from now.",
  },
  {
    title: "Across Maharashtra",
    text: "Based in Maharashtra and available to travel across Pune, Mumbai, Nashik, Kolhapur, Satara, Konkan, and destination venues.",
  },
];

export const faqs = [
  {
    question: "Which cities in Maharashtra do you cover?",
    answer:
      "We cover weddings, pre-weddings, and portrait sessions across Maharashtra — including Pune, Mumbai, Nashik, Kolhapur, Satara, Mahabaleshwar, Lonavala, Chhatrapati Sambhajinagar, and Konkan coastal venues.",
  },
  {
    question: "How far in advance should we book our date?",
    answer:
      "For weddings and pre-wedding shoots during peak muhurat season, we recommend reserving 2–4 months ahead. Maternity, baby, and portrait sessions can usually be scheduled 2–4 weeks in advance.",
  },
  {
    question: "Do you handle both indoor studio and outdoor shoots?",
    answer:
      "Yes! Choose our softly lit indoor setup for controlled editorial portraits and newborn comfort, head outdoors for Sahyadri hills or coastal sunsets, or combine both in one session.",
  },
  {
    question: "How soon will we receive our edited photographs and video?",
    answer:
      "A curated preview set is shared within a few days for portrait and wedding shoots. Full edited galleries are delivered in 2–4 weeks, and cinematic films in 4–6 weeks depending on event scale.",
  },
];

export const serviceCities = [
  "Pune",
  "Mumbai",
  "Nashik",
  "Kolhapur",
  "Mahabaleshwar",
  "Lonavala",
  "Satara",
  "Konkan",
  "Chhatrapati Sambhajinagar",
  "solapur",
  "sangli",
];
