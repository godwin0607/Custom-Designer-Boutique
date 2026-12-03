import { motion, useScroll, useTransform } from 'motion/react';
import { Heart, Instagram } from 'lucide-react';
import { useRef, useState } from 'react';
import { BOUTIQUE_CONFIG, BOUTIQUE_IMAGES } from '../config/boutiqueConfig';
import {
  ResilientImage,
  triggerHaptic,
  usePrefersReducedMotion,
} from '../utils/feedback';

const CLIENT_FEED = [
  {
    id: 'ig-1',
    image: BOUTIQUE_IMAGES.heroLehenga,
    alt: 'Bride seated inside carved archway wearing custom peacock teal lehenga',
    caption: 'Muhurtham morning in peacock zardosi',
    baseLikes: 148,
    objectPos: 'object-[50%_28%]',
  },
  {
    id: 'ig-2',
    image: BOUTIQUE_IMAGES.bridalBlouse,
    alt: 'Back profile of emerald scalloped maggam bridal blouse with pearl tassels',
    caption: 'Hand-knotted pearl latkans & scalloped back',
    baseLikes: 214,
    objectPos: 'object-top',
  },
  {
    id: 'ig-3',
    image: BOUTIQUE_IMAGES.aariMacro,
    alt: 'Macro view of gold kasab and mirror embroidery stretched on wooden frame',
    caption: 'Morning light on the aari adda frame',
    baseLikes: 186,
    objectPos: 'object-center',
  },
  {
    id: 'ig-4',
    image: BOUTIQUE_IMAGES.sareeAfter,
    alt: 'Converted crimson Kanjeevaram silk reception gown in boutique studio',
    caption: '30-year-old Kanjeevaram reborn for reception',
    baseLikes: 263,
    objectPos: 'object-[50%_20%]',
  },
  {
    id: 'ig-5',
    image: BOUTIQUE_IMAGES.gentsKids,
    alt: 'Ivory silk sherwani and miniature child pattu pavadai matching outfit set',
    caption: 'Father & daughter ivory silk twinning',
    baseLikes: 192,
    objectPos: 'object-[28%_42%]',
  },
];

export function InstagramStripSection() {
  const reducedMotion = usePrefersReducedMotion();
  const stripRef = useRef<HTMLElement>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: stripRef,
    offset: ['start end', 'end start'],
  });

  const yEven = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const yOdd = useTransform(scrollYProgress, [0, 1], [10, -10]);

  const toggleLike = (id: string) => {
    triggerHaptic(12);
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="instagram-strip"
      data-section-theme="dark"
      ref={stripRef}
      className="relative overflow-hidden bg-[var(--teal-deep)] py-16 text-[#F6EFE3] sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C9A24D]">
              From Our Fitting Room
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-tight text-[#F6EFE3] text-balance">
              As Seen on Our <em className="italic text-[#DFC075]">Clients</em>
            </h2>
          </div>

          <a
            href={BOUTIQUE_CONFIG.instagramUrl}
            onClick={(e) => {
              e.preventDefault();
              triggerHaptic(8);
              const contactEl = document.querySelector('#contact');
              contactEl?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC075] transition-colors hover:text-[#F6EFE3]"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>{BOUTIQUE_CONFIG.instagramHandle}</span>
          </a>
        </div>

        {/* 5 Square Images with Subtle Parallax & Heart-on-Hover/Tap */}
        <div
          onDragStart={(e) => e.preventDefault()}
          className="no-native-drag mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
        >
          {CLIENT_FEED.map((post, idx) => {
            const liked = !!likedIds[post.id];
            const count = post.baseLikes + (liked ? 1 : 0);

            return (
              <motion.div
                key={post.id}
                style={
                  reducedMotion
                    ? undefined
                    : { y: idx % 2 === 0 ? yEven : yOdd }
                }
                className={`group relative overflow-hidden rounded-sm border border-[#C9A24D]/30 bg-[#051B20] ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <ResilientImage
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    fallbackTitle={post.caption}
                    className={`h-full w-full object-cover ${post.objectPos} transition-transform duration-700 group-hover:scale-105`}
                  />

                  {/* Hover / Focus Overlay with Heart Toggle */}
                  <div className="absolute inset-0 flex flex-col justify-between bg-[#07252B]/65 p-3 opacity-0 transition-opacity duration-250 group-hover:opacity-100 focus-within:opacity-100">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => toggleLike(post.id)}
                        aria-label={liked ? `Unlike ${post.caption}` : `Like ${post.caption}`}
                        aria-pressed={liked}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#C9A24D]/50 bg-[#07252B]/85 px-3 text-xs font-medium text-[#F6EFE3] transition-colors hover:border-[#DFC075]"
                      >
                        <Heart
                          className={`h-3.5 w-3.5 transition-colors ${
                            liked ? 'fill-[#C9A24D] text-[#C9A24D]' : 'text-[#DFC075]'
                          }`}
                        />
                        <span className="tabular-nums">{count}</span>
                      </button>
                    </div>
                    <p className="text-xs leading-snug text-[#F6EFE3]">{post.caption}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
