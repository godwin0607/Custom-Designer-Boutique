/**
 * ============================================================================
 * BOUTIQUE MASTER CONFIGURATION
 * Edit all brand copy, phone numbers, WhatsApp links, pricing placeholders,
 * and image assets right here for instant client handoff.
 * ============================================================================
 */

export const BOUTIQUE_CONFIG = {
  brandName: '[BOUTIQUE NAME]',
  tagline: 'Stitched to your story.',
  announcement: 'Free alterations on every custom order · Home consultations available',
  phoneDisplay: '+91 98400 00000',
  phoneHref: 'tel:+919840000000',
  whatsappNumber: '919840000000', // Digits only with country code
  email: 'atelier@boutiquename.in',
  addressLine1: '42 Cathedral Garden Road, Nungambakkam',
  addressLine2: 'Chennai, Tamil Nadu 600034',
  googleMapsUrl: 'https://maps.google.com/?q=Nungambakkam+Chennai',
  hours: [
    { days: 'Tue – Sat', time: '10:30 AM – 8:00 PM' },
    { days: 'Sunday', time: '11:30 AM – 6:30 PM (By Appointment)' },
    { days: 'Monday', time: 'Atelier Closed (Artisan Studio Day)' },
  ],
  instagramHandle: '@boutique.atelier',
  instagramUrl: '#instagram-strip',
  stats: {
    yearsExperience: 14,
    happyBrides: 500,
    customDesigns: 1200,
    onTimeDelivery: 98,
  },
} as const;

/** Helper to build prefilled WhatsApp enquiry URLs */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BOUTIQUE_CONFIG.whatsappNumber}?text=${encoded}`;
}

/**
 * Generated high-resolution fashion & craftsmanship images.
 * Client can swap any path here with real boutique photographs.
 */
export const BOUTIQUE_IMAGES = {
  heroLehenga: '/src/assets/images/hero_bridal_lehenga_1796288735772.jpg',
  bridalBlouse: '/src/assets/images/bridal_blouse_back_1796288737171.jpg',
  sareeBefore: '/src/assets/images/saree_before_heirloom_1796288735463.jpg',
  sareeAfter: '/src/assets/images/saree_after_gown_1796288737084.jpg',
  aariMacro: '/src/assets/images/aari_embroidery_macro_1796288734965.jpg',
  gentsKids: '/src/assets/images/gents_kids_couture_1796288737301.jpg',
} as const;

export interface HeroSlide {
  id: string;
  label: string;
  image: string;
  alt: string;
  captionTitle: string;
  captionDetail: string;
  focalClass?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-01',
    label: '01',
    image: BOUTIQUE_IMAGES.heroLehenga,
    alt: 'Custom peacock teal and antique gold zardosi embroidered bridal lehenga photographed beneath sandstone arches',
    captionTitle: '500+ custom pieces',
    captionDetail: 'Made-to-measure bridal lehengas & drapes',
    focalClass: 'object-center',
  },
  {
    id: 'slide-02',
    label: '02',
    image: BOUTIQUE_IMAGES.bridalBlouse,
    alt: 'Back portrait of a deep emerald silk bridal blouse featuring hand-stitched gold maggam embroidery and pearl tassels',
    captionTitle: 'Handcrafted Aari',
    captionDetail: '60–140 hours of artisan embroidery per blouse',
    focalClass: 'object-top',
  },
  {
    id: 'slide-03',
    label: '03',
    image: BOUTIQUE_IMAGES.sareeAfter,
    alt: 'Heirloom crimson and gold zari Kanjeevaram saree tailored into a structured floor-length gown on an atelier dress form',
    captionTitle: 'Heirloom Conversions',
    captionDetail: 'Old silk sarees reborn as bespoke gowns',
    focalClass: 'object-center',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  shortTag: string;
  description: string;
  priceHint: string;
  image: string;
  alt: string;
  objectPosition: string;
  subStyles: string[];
  configuratorType: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'aari-blouses',
    title: 'Aari & Bridal Blouses',
    shortTag: 'Maggam & Zardosi',
    description: 'Sculpted bridal silhouettes hand-worked on wooden frames with antique kasab.',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.bridalBlouse,
    alt: 'Bespoke deep emerald bridal silk blouse with scalloped golden aari back embroidery and pearl tassels',
    objectPosition: 'object-[50%_28%]',
    subStyles: ['Zardosi Bridal Cuts', 'Maggam Sleeves', '3D Pearl Latkans', 'Scalloped Back Necklines'],
    configuratorType: 'Bridal Blouse',
  },
  {
    id: 'saree-conversion',
    title: 'Saree Conversion',
    shortTag: 'Heirloom Reimagined',
    description: 'Transform cherished Kanjeevaram or Banarasi sarees into tailored modern silhouettes.',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.sareeAfter,
    alt: 'Tailored floor-length reception gown created from a vintage crimson and gold zari Kanjeevaram silk saree',
    objectPosition: 'object-center',
    subStyles: ['Pleated Silk Gowns', 'Can-Can Lehengas', 'Floor-Length Anarkalis', 'Indo-Western Capes'],
    configuratorType: 'Saree Conversion',
  },
  {
    id: 'lehenga',
    title: 'Bespoke Lehenga',
    shortTag: 'Bridal & Festive',
    description: 'Hand-panelled kalidar skirts, corseted blouses, and double-draped dupattas.',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.heroLehenga,
    alt: 'Peacock teal custom bridal lehenga with heavy antique gold floral zardosi borders',
    objectPosition: 'object-[50%_30%]',
    subStyles: ['Bridal Trousseau', 'Engagement Pastels', 'Langa Voni / Half-Saree', 'Festive Organza'],
    configuratorType: 'Lehenga',
  },
  {
    id: 'kids-outfits',
    title: "Kids' Outfits",
    shortTag: 'Little Heirlooms',
    description: 'Soft-lined pattu pavadai, mini lehengas, and comfortable family-twinning sets.',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.gentsKids,
    alt: 'Miniature ivory and antique gold silk pattu pavadai lehenga crafted for children in the atelier',
    objectPosition: 'object-[36%_40%]',
    subStyles: ['Pattu Pavadai', 'Mini Lehengas', 'Soft Cotton-Lined Silk', 'Mom & Me Twinning'],
    configuratorType: "Kids' Outfit",
  },
  {
    id: 'gents-outfits',
    title: "Gents' Outfits",
    shortTag: 'Tailored Heritage',
    description: 'Architectural sherwanis, silk shirt-veshti sets, and couple-matched collars.',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.gentsKids,
    alt: 'Bespoke ivory raw silk gents sherwani with fine antique gold collar and placket zardosi embroidery',
    objectPosition: 'object-[82%_26%]',
    subStyles: ['Bespoke Sherwani', 'Jodhpuri Bandhgala', 'Silk Shirt & Veshti', 'Couple-Matched Stoles'],
    configuratorType: "Gents' Sherwani",
  },
];

export interface AariHotspot {
  id: string;
  label: string;
  technique: string;
  detail: string;
  craftHours: string;
  xPercent: number;
  yPercent: number;
}

export const AARI_HOTSPOTS: AariHotspot[] = [
  {
    id: 'zardosi',
    label: 'Zardosi',
    technique: 'Dabka & Kasab Coiling',
    detail: 'Fine coiled metallic springs stitched by hand to raise architectural lotus and paisley reliefs.',
    craftHours: '35+ hrs per panel',
    xPercent: 52,
    yPercent: 54,
  },
  {
    id: 'beadwork',
    label: 'Bead work',
    technique: 'Seed Pearls & Cut-Dana',
    detail: 'Micro glass beads and freshwater-toned seed pearls anchored individually so they never snag drapes.',
    craftHours: 'Double-knotted',
    xPercent: 41,
    yPercent: 65,
  },
  {
    id: 'mirrorwork',
    label: 'Mirror work',
    technique: 'Hand-Cased Shisha',
    detail: 'Authentic bevelled glass mirrors framed with concentric gold zari buttonhole stitches for candlelit gleam.',
    craftHours: 'Zero-glue setting',
    xPercent: 62,
    yPercent: 55,
  },
  {
    id: 'threadwork',
    label: 'Thread work',
    technique: 'Resham & Silk Chain Stitch',
    detail: 'Lustrous dyed silk threads worked with a hooked aari needle for feather-light tonal shading.',
    craftHours: '100% hand-loomed silk',
    xPercent: 32,
    yPercent: 74,
  },
];

export interface ConversionExample {
  id: string;
  title: string;
  subtitle: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeFilterClass?: string;
  afterFilterClass?: string;
  note: string;
  timeline: string;
  priceHint: string;
}

export const CONVERSION_EXAMPLES: ConversionExample[] = [
  {
    id: 'kanjeevaram-gown',
    title: 'Kanjeevaram Saree → Reception Gown',
    subtitle: 'Preserved pure gold zari pallu along the bodice & pleats',
    beforeLabel: 'Before · Folded Heirloom Saree',
    afterLabel: 'After · Tailored Lehenga Gown',
    beforeImage: BOUTIQUE_IMAGES.sareeBefore,
    afterImage: BOUTIQUE_IMAGES.sareeAfter,
    beforeAlt: 'Vintage crimson and antique gold zari Kanjeevaram saree before tailoring',
    afterAlt: 'Completed tailored crimson and gold Kanjeevaram reception gown on atelier mannequin',
    note: 'A 30-year-old wedding Kanjeevaram converted with a sweetheart corset bodice, concealed pockets, and detachable drape.',
    timeline: '3 weeks · 2 fittings',
    priceHint: 'Starting from ₹____',
  },
  {
    id: 'banarasi-lehenga',
    title: 'Maternal Silk → Bridal Lehenga',
    subtitle: '24-panel flared skirt paired with fresh zardosi border',
    beforeLabel: 'Before · Unstitched Heritage Drape',
    afterLabel: 'After · Custom Bridal Lehenga',
    beforeImage: BOUTIQUE_IMAGES.sareeBefore,
    afterImage: BOUTIQUE_IMAGES.heroLehenga,
    beforeAlt: 'Heirloom silk saree laid out with brass tailoring shears before conversion',
    afterAlt: 'Finished custom bridal lehenga with rich gold embroidery inside heritage arch',
    beforeFilterClass: 'hue-rotate-[165deg] saturate-90 contrast-105',
    note: 'Original zari borders carefully unpicked, reinforced with cotton mulmul lining, and set into a structured kalidar flare.',
    timeline: '4 weeks · 2 fittings',
    priceHint: 'Starting from ₹____',
  },
  {
    id: 'vintage-maggam',
    title: 'Heirloom Border → Maggam Ensemble',
    subtitle: 'Saree border re-engineered into an ornate scalloped blouse',
    beforeLabel: 'Before · Handloom Zari & Frame',
    afterLabel: 'After · Scalloped Maggam Blouse',
    beforeImage: BOUTIQUE_IMAGES.aariMacro,
    afterImage: BOUTIQUE_IMAGES.bridalBlouse,
    beforeAlt: 'Raw silk and hand embroidery stretched on wooden aari frame',
    afterAlt: 'Finished deep emerald silk bridal blouse with scalloped maggam back',
    note: 'Matched raw silk dyed to order and hand-embroidered to echo the original family weave across sleeves and back.',
    timeline: '3 weeks · 1 fitting',
    priceHint: 'Starting from ₹____',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Bridal Blouses'
  | 'Lehenga'
  | 'Saree Conversion'
  | 'Kids'
  | 'Gents';

export interface LookbookItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  fabricNote: string;
  priceHint: string;
  image: string;
  alt: string;
  aspect: 'tall' | 'square' | 'wide';
  objectPos?: string;
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-1',
    title: 'Peacock Zardosi Bridal Lehenga',
    category: 'Lehenga',
    fabricNote: 'Pure Katan Silk · Antique Kasab',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.heroLehenga,
    alt: 'Custom peacock teal bridal lehenga with heavy antique gold zardosi embroidery',
    aspect: 'tall',
  },
  {
    id: 'look-2',
    title: 'Scalloped Emerald Maggam Blouse',
    category: 'Bridal Blouses',
    fabricNote: 'Handloom Raw Silk · Pearl Latkans',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.bridalBlouse,
    alt: 'Emerald teal silk bridal blouse with scalloped back and pearl drop tassels',
    aspect: 'tall',
  },
  {
    id: 'look-3',
    title: 'Heirloom Kanjeevaram Gown',
    category: 'Saree Conversion',
    fabricNote: 'Converted Family Silk · Draped Pallu',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.sareeAfter,
    alt: 'Tailored crimson Kanjeevaram saree conversion gown on atelier dress form',
    aspect: 'tall',
  },
  {
    id: 'look-4',
    title: 'Artisan Kasab & Shisha Frame',
    category: 'Bridal Blouses',
    fabricNote: '68 Hours · Zardosi & Mirror Work',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.aariMacro,
    alt: 'Macro detail of gold kasab, seed pearls, and mirror work on wooden frame',
    aspect: 'wide',
  },
  {
    id: 'look-5',
    title: 'Ivory Zardosi Gents Sherwani',
    category: 'Gents',
    fabricNote: 'Tussar Raw Silk · Collar Craft',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.gentsKids,
    alt: 'Custom ivory silk sherwani with antique gold embroidered mandarin collar',
    aspect: 'square',
    objectPos: 'object-[80%_22%]',
  },
  {
    id: 'look-6',
    title: 'Mini Ivory Pattu Pavadai Set',
    category: 'Kids',
    fabricNote: 'Mulmul-Lined Silk · Breathable Fit',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.gentsKids,
    alt: 'Bespoke child ivory and gold silk pattu pavadai paired with coordinating family wear',
    aspect: 'square',
    objectPos: 'object-[28%_42%]',
  },
  {
    id: 'look-7',
    title: 'Crimson Zari Drape & Brass Shears',
    category: 'Saree Conversion',
    fabricNote: 'Pattern Assessment · Custom Fit',
    priceHint: 'Starting from ₹____',
    image: BOUTIQUE_IMAGES.sareeBefore,
    alt: 'Vintage crimson silk saree prepared for custom conversion with brass shears',
    aspect: 'tall',
  },
];

export interface OccasionCard {
  id: string;
  title: string;
  subtitle: string;
  pairing: string;
  image: string;
  alt: string;
  objectPos?: string;
  targetCategory: GalleryCategory;
}

export const OCCASIONS_LIST: OccasionCard[] = [
  {
    id: 'wedding',
    title: 'Wedding',
    subtitle: 'Muhurtham & Pheras',
    pairing: 'Heavy Zardosi Blouses · Bridal Lehengas',
    image: BOUTIQUE_IMAGES.heroLehenga,
    alt: 'Peacock teal and gold bridal lehenga for wedding ceremonies',
    targetCategory: 'Lehenga',
  },
  {
    id: 'engagement',
    title: 'Engagement',
    subtitle: 'Sangeet & Ring Ceremony',
    pairing: 'Scalloped Maggam · Draped Gowns',
    image: BOUTIQUE_IMAGES.bridalBlouse,
    alt: 'Scalloped maggam silk blouse tailored for engagement celebrations',
    targetCategory: 'Bridal Blouses',
  },
  {
    id: 'reception',
    title: 'Reception',
    subtitle: 'Evening Couture Silhouettes',
    pairing: 'Converted Silk Gowns · Sherwanis',
    image: BOUTIQUE_IMAGES.sareeAfter,
    alt: 'Structured reception gown crafted from crimson silk saree',
    targetCategory: 'Saree Conversion',
  },
  {
    id: 'festive',
    title: 'Festive',
    subtitle: 'Diwali, Pongal & Puja',
    pairing: 'Langa Voni · Silk Kurtas & Blouses',
    image: BOUTIQUE_IMAGES.aariMacro,
    alt: 'Rich maroon and teal silk embroidery detail for festive wear',
    targetCategory: 'Bridal Blouses',
  },
  {
    id: 'baby-functions',
    title: 'Baby Functions',
    subtitle: 'Naming, Annaprashan & 1st Birthday',
    pairing: 'Mulmul-Lined Pattu Pavadai',
    image: BOUTIQUE_IMAGES.gentsKids,
    alt: 'Miniature ivory silk pattu pavadai tailored for baby celebrations',
    objectPos: 'object-[36%_42%]',
    targetCategory: 'Kids',
  },
  {
    id: 'family-twinning',
    title: 'Family Twinning',
    subtitle: 'Coordinated Trousseau Sets',
    pairing: 'Matching Sherwani, Lehenga & Kids',
    image: BOUTIQUE_IMAGES.gentsKids,
    alt: 'Coordinated ivory and gold sherwani and child lehenga on atelier rack',
    objectPos: 'object-[24%_45%]',
    targetCategory: 'Gents',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Personal Consultation',
    duration: 'Day 1 · Studio or Home',
    description: 'Sit down with our lead stylist to discuss your occasion, saree heirloom, silhouette inspirations, and budget comfort.',
  },
  {
    number: '02',
    title: 'Design & Fabric Selection',
    duration: 'Days 2–4',
    description: 'Review custom neckline sketches, handloom silk dye swatches, and real kasab embroidery sample boards.',
  },
  {
    number: '03',
    title: 'Precision Measurements',
    duration: '32-Point Fit Profile',
    description: 'Detailed posture-aware measurements (or guided video measurement kit for overseas brides) for zero-pinch comfort.',
  },
  {
    number: '04',
    title: 'Handwork & Trial Fitting',
    duration: 'Weeks 2–3',
    description: 'Master karigars complete frame embroidery before our basted muslin and final garment trial with free adjustments.',
  },
  {
    number: '05',
    title: 'Steamed & Delivered',
    duration: 'Ready for the Celebration',
    description: 'Pressed, packed in breathable muslin garment bags with spare beads/latkans, and delivered on schedule.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  cityAndOccasion: string;
  outfit: string;
  quote: string;
  monogram: string;
  accentHex: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Ananya Sundaram',
    cityAndOccasion: 'Chennai · December Bride',
    outfit: 'Peacock Zardosi Bridal Blouse & Lehenga',
    quote:
      'I brought my mother’s 32-year-old Kanjeevaram and felt nervous about cutting it. They preserved every inch of the gold pallu and tailored a bridal blouse that needed zero pins on my wedding morning.',
    monogram: 'AS',
    accentHex: '#0B3A42',
    rating: 5,
  },
  {
    id: 'test-2',
    name: 'Meenakshi & Karthik R.',
    cityAndOccasion: 'Bengaluru · Reception & Family Twinning',
    outfit: 'Ivory Sherwani, Saree Gown & Baby Pavadai',
    quote:
      'All three of our outfits—Karthik’s sherwani collar, my reception drape, and our daughter’s pattu pavadai—shared the exact same lotus motif. Even after dancing for four hours, nothing felt heavy.',
    monogram: 'MK',
    accentHex: '#5A1424',
    rating: 5,
  },
  {
    id: 'test-3',
    name: 'Divya Narayanan',
    cityAndOccasion: 'Singapore · Video Consultation Bride',
    outfit: 'Emerald Scalloped Maggam Blouse',
    quote:
      'We did the entire measurement call over WhatsApp video. When the parcel arrived in Singapore, the scalloped back hugged my shoulders like it had been pinned on me in person.',
    monogram: 'DN',
    accentHex: '#8E6D28',
    rating: 5,
  },
  {
    id: 'test-4',
    name: 'Lakshmi Subramanian',
    cityAndOccasion: 'Coimbatore · Mother of the Bride',
    outfit: 'Two Heirloom Saree Conversions',
    quote:
      'Unworn sarees sitting in my cedar trunk for twenty years became two timeless anarkalis for my daughter’s sangeet. Their patience during the fitting trial made all the difference.',
    monogram: 'LS',
    accentHex: '#07252B',
    rating: 5,
  },
];

export const CONFIGURATOR_OPTIONS = {
  outfitTypes: [
    { id: 'Bridal Blouse', label: 'Bridal Blouse', silhouette: 'blouse' as const },
    { id: 'Lehenga', label: 'Bridal / Festive Lehenga', silhouette: 'lehenga' as const },
    { id: 'Saree Conversion', label: 'Saree Conversion Gown', silhouette: 'gown' as const },
    { id: "Kids' Outfit", label: "Kids' Pattu Pavadai", silhouette: 'kids' as const },
    { id: "Gents' Sherwani", label: "Gents' Sherwani", silhouette: 'sherwani' as const },
  ],
  occasions: ['Wedding', 'Engagement', 'Reception', 'Festive', 'Naming Ceremony'],
  palettes: [
    { id: 'peacock', name: 'Peacock Teal', primary: '#0B3A42', secondary: '#C9A24D', trim: '#DFC075' },
    { id: 'maroon', name: 'Heirloom Maroon', primary: '#5A1424', secondary: '#C9A24D', trim: '#F6EFE3' },
    { id: 'ivory', name: 'Antique Ivory', primary: '#EADDC6', secondary: '#A88234', trim: '#5A1424' },
    { id: 'emerald', name: 'Forest Emerald', primary: '#0E4438', secondary: '#D4B05D', trim: '#F6EFE3' },
    { id: 'mustard', name: 'Haldi Mustard', primary: '#B88428', secondary: '#5A1424', trim: '#F6EFE3' },
    { id: 'plum', name: 'Midnight Plum', primary: '#3B1933', secondary: '#C9A24D', trim: '#EADDC6' },
  ],
  workStyles: [
    { id: 'Deep Zardosi', note: 'Raised antique kasab & dabka', density: 'rich' as const },
    { id: 'Maggam & Pearls', note: 'Scalloped edges with seed pearls', density: 'medium' as const },
    { id: 'Mirror & Thread', note: 'Shisha mirrors & resham silk', density: 'medium' as const },
    { id: 'Minimal Zari Border', note: 'Clean tailoring with heirloom border', density: 'minimal' as const },
  ],
};
