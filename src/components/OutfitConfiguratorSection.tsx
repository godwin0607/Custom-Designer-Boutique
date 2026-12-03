import { motion } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import {
  BOUTIQUE_CONFIG,
  CONFIGURATOR_OPTIONS,
  buildWhatsAppUrl,
} from '../config/boutiqueConfig';
import {
  spawnTapRipple,
  triggerHaptic,
  usePrefersReducedMotion,
} from '../utils/feedback';

export interface OutfitConfigState {
  outfitType: string;
  occasion: string;
  paletteId: string;
  workStyle: string;
}

interface OutfitConfiguratorSectionProps {
  config: OutfitConfigState;
  onChange: (next: OutfitConfigState) => void;
  onUseInForm: (summary: string, outfitType: string) => void;
}

function CoutureSilhouettePreview({
  silhouette,
  primary,
  secondary,
  trim,
  density,
}: {
  silhouette: 'blouse' | 'lehenga' | 'gown' | 'kids' | 'sherwani';
  primary: string;
  secondary: string;
  trim: string;
  density: 'rich' | 'medium' | 'minimal';
}) {
  const showRichMotifs = density === 'rich';
  const showMediumMotifs = density === 'rich' || density === 'medium';

  return (
    <svg
      viewBox="0 0 220 260"
      className="h-56 w-auto drop-shadow-lg sm:h-64"
      role="img"
      aria-label="Live custom outfit silhouette preview"
    >
      {/* Subtle arched backdrop niche */}
      <path
        d="M35 245 V100 A75 75 0 0 1 185 100 V245 Z"
        fill="none"
        stroke={secondary}
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      {silhouette === 'blouse' && (
        <g>
          {/* Sculpted Blouse Silhouette */}
          <path
            d="M65 55 L42 98 L62 112 L72 95 L72 155 Q110 165 148 155 L148 95 L158 112 L178 98 L155 55 L132 48 Q110 88 88 48 Z"
            fill={primary}
            stroke={secondary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Scalloped neckline gold embroidery */}
          <path
            d="M88 48 Q110 88 132 48"
            fill="none"
            stroke={trim}
            strokeWidth={showRichMotifs ? '4.5' : '2.5'}
            strokeDasharray={showMediumMotifs ? '3 2' : undefined}
          />
          {/* Sleeve borders */}
          <path d="M44 96 L63 110" stroke={secondary} strokeWidth="3.5" />
          <path d="M176 96 L157 110" stroke={secondary} strokeWidth="3.5" />
          {/* Pearl latkan drop tassels */}
          <path d="M110 84 L106 112 M110 84 L114 112" stroke={trim} strokeWidth="1.2" />
          <circle cx="106" cy="115" r="2.8" fill={trim} />
          <circle cx="114" cy="115" r="2.8" fill={trim} />
          {showMediumMotifs && (
            <>
              <circle cx="84" cy="126" r="3" fill={secondary} fillOpacity="0.8" />
              <circle cx="136" cy="126" r="3" fill={secondary} fillOpacity="0.8" />
              <circle cx="110" cy="136" r="3.5" fill={secondary} fillOpacity="0.85" />
            </>
          )}
          {showRichMotifs && (
            <path
              d="M74 148 Q110 158 146 148"
              fill="none"
              stroke={secondary}
              strokeWidth="4"
              strokeDasharray="2 3"
            />
          )}
        </g>
      )}

      {(silhouette === 'lehenga' || silhouette === 'gown' || silhouette === 'kids') && (
        <g>
          {/* Blouse / Bodice */}
          <path
            d="M78 46 L62 78 L76 86 L84 74 L84 108 L136 108 L136 74 L144 86 L158 78 L142 46 L124 42 Q110 66 96 42 Z"
            fill={primary}
            stroke={secondary}
            strokeWidth="1.8"
          />
          {/* Flared Skirt / Gown */}
          <path
            d={
              silhouette === 'kids'
                ? 'M82 114 L52 212 Q110 226 168 212 L138 114 Z'
                : 'M82 112 L38 232 Q110 248 182 232 L138 112 Z'
            }
            fill={primary}
            stroke={secondary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Kalidar panel pleats */}
          <path
            d="M98 113 L78 234 M110 113 L110 238 M122 113 L142 234"
            stroke={secondary}
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          {/* Diagonal Draped Dupatta / Saree Pallu */}
          {silhouette !== 'kids' && (
            <path
              d="M126 44 L80 112 L52 178 L66 184 L96 116 L138 50 Z"
              fill={secondary}
              fillOpacity="0.32"
              stroke={trim}
              strokeWidth="1.4"
            />
          )}
          {/* Heavy Zari / Zardosi Hem Border */}
          <path
            d={silhouette === 'kids' ? 'M55 202 Q110 216 165 202' : 'M43 218 Q110 234 177 218'}
            fill="none"
            stroke={secondary}
            strokeWidth={showRichMotifs ? '8' : '4.5'}
          />
          {showMediumMotifs && (
            <g fill={trim} fillOpacity="0.85">
              <circle cx="85" cy="175" r="2.2" />
              <circle cx="110" cy="168" r="2.4" />
              <circle cx="135" cy="175" r="2.2" />
              <circle cx="96" cy="195" r="2.2" />
              <circle cx="124" cy="195" r="2.2" />
            </g>
          )}
        </g>
      )}

      {silhouette === 'sherwani' && (
        <g>
          {/* Sherwani Coat */}
          <path
            d="M84 42 L56 60 L44 136 L66 140 L74 88 L74 228 L106 228 L110 214 L114 228 L146 228 L146 88 L154 140 L176 136 L164 60 L136 42 L124 34 L96 34 Z"
            fill={primary}
            stroke={secondary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Mandarin Collar & Placket Embroidery */}
          <path d="M96 34 L124 34 L126 44 L94 44 Z" fill={secondary} fillOpacity="0.55" stroke={trim} strokeWidth="1.2" />
          <path
            d="M110 44 L110 154"
            stroke={secondary}
            strokeWidth={showRichMotifs ? '5' : '2.5'}
          />
          {/* Cuff Borders */}
          <path d="M46 130 L66 134" stroke={secondary} strokeWidth="4" />
          <path d="M174 130 L154 134" stroke={secondary} strokeWidth="4" />
          {showMediumMotifs && (
            <g fill={trim}>
              <circle cx="110" cy="64" r="2.2" />
              <circle cx="110" cy="84" r="2.2" />
              <circle cx="110" cy="104" r="2.2" />
              <circle cx="110" cy="124" r="2.2" />
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

export function OutfitConfiguratorSection({
  config,
  onChange,
  onUseInForm,
}: OutfitConfiguratorSectionProps) {
  const reducedMotion = usePrefersReducedMotion();

  const activeOutfit =
    CONFIGURATOR_OPTIONS.outfitTypes.find((o) => o.id === config.outfitType) ??
    CONFIGURATOR_OPTIONS.outfitTypes[0];

  const activePalette =
    CONFIGURATOR_OPTIONS.palettes.find((p) => p.id === config.paletteId) ??
    CONFIGURATOR_OPTIONS.palettes[0];

  const activeWork =
    CONFIGURATOR_OPTIONS.workStyles.find((w) => w.id === config.workStyle) ??
    CONFIGURATOR_OPTIONS.workStyles[0];

  const summaryText = `Namaste ${BOUTIQUE_CONFIG.brandName}! I designed a custom outfit on your site:\n• Outfit: ${activeOutfit.label}\n• Occasion: ${config.occasion}\n• Colour Palette: ${activePalette.name}\n• Craft & Work: ${activeWork.id}\nI would love to book a consultation and know the timeline & pricing.`;

  const whatsappHref = buildWhatsAppUrl(summaryText);

  return (
    <section id="design-outfit" data-section-theme="ivory" className="relative bg-[var(--ivory)] py-16 text-[#07252B] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="border-b border-[#07252B]/12 pb-8"
        >
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#5A1424]">
            Interactive Studio
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-tight text-[#07252B] text-balance">
            Design Your <em className="italic text-[#9A7426]">Outfit</em>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#354B4F]">
            Mix silhouettes, silk tones, and hand-embroidery styles to preview your custom brief and
            send it straight to our master stylist on WhatsApp.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: 4-Step Interactive Controls */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Outfit Type */}
            <div>
              <span className="block text-xs font-semibold tracking-[0.18em] uppercase text-[#07252B]">
                01. Choose Outfit Type
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {CONFIGURATOR_OPTIONS.outfitTypes.map((opt) => {
                  const selected = config.outfitType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        triggerHaptic(8);
                        onChange({ ...config, outfitType: opt.id });
                      }}
                      aria-pressed={selected}
                      className={`min-h-[44px] rounded-sm border px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                        selected
                          ? 'border-[#07252B] bg-[#07252B] text-[#DFC075]'
                          : 'border-[#07252B]/20 bg-[#EFE6D5]/70 text-[#07252B] hover:border-[#07252B]/60'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Occasion */}
            <div>
              <span className="block text-xs font-semibold tracking-[0.18em] uppercase text-[#07252B]">
                02. Select Occasion
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {CONFIGURATOR_OPTIONS.occasions.map((occ) => {
                  const selected = config.occasion === occ;
                  return (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => {
                        triggerHaptic(8);
                        onChange({ ...config, occasion: occ });
                      }}
                      aria-pressed={selected}
                      className={`min-h-[44px] rounded-sm border px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                        selected
                          ? 'border-[#5A1424] bg-[#5A1424] text-[#F6EFE3]'
                          : 'border-[#07252B]/20 bg-[#EFE6D5]/70 text-[#07252B] hover:border-[#07252B]/60'
                      }`}
                    >
                      {occ}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Colour Palette via Silk Swatches */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#07252B]">
                  03. Silk Colour Palette
                </span>
                <span className="text-xs font-medium text-[#5A1424]">{activePalette.name}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
                {CONFIGURATOR_OPTIONS.palettes.map((pal) => {
                  const selected = config.paletteId === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => {
                        triggerHaptic(8);
                        onChange({ ...config, paletteId: pal.id });
                      }}
                      aria-label={`Select colour palette ${pal.name}`}
                      aria-pressed={selected}
                      className={`group flex flex-col items-center rounded-sm border p-2.5 transition-colors ${
                        selected
                          ? 'border-[#07252B] bg-[#EFE6D5]'
                          : 'border-[#07252B]/15 bg-transparent hover:border-[#07252B]/40'
                      }`}
                    >
                      <span
                        style={{
                          background: `linear-gradient(135deg, ${pal.primary} 68%, ${pal.secondary} 68%)`,
                        }}
                        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#07252B]/25 shadow-inner"
                      >
                        {selected && (
                          <Check className="h-4 w-4 text-white drop-shadow" aria-hidden="true" />
                        )}
                      </span>
                      <span className="mt-1.5 text-center text-[11px] font-medium leading-tight text-[#07252B]">
                        {pal.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Neckline / Work Style */}
            <div>
              <span className="block text-xs font-semibold tracking-[0.18em] uppercase text-[#07252B]">
                04. Embroidery &amp; Neckline Work
              </span>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CONFIGURATOR_OPTIONS.workStyles.map((work) => {
                  const selected = config.workStyle === work.id;
                  return (
                    <button
                      key={work.id}
                      type="button"
                      onClick={() => {
                        triggerHaptic(8);
                        onChange({ ...config, workStyle: work.id });
                      }}
                      aria-pressed={selected}
                      className={`min-h-[54px] rounded-sm border p-3.5 text-left transition-colors ${
                        selected
                          ? 'border-[#07252B] bg-[#07252B] text-[#F6EFE3]'
                          : 'border-[#07252B]/20 bg-[#EFE6D5]/70 text-[#07252B] hover:border-[#07252B]/60'
                      }`}
                    >
                      <span
                        className={`block text-xs font-semibold tracking-wide ${
                          selected ? 'text-[#DFC075]' : 'text-[#07252B]'
                        }`}
                      >
                        {work.id}
                      </span>
                      <span
                        className={`mt-0.5 block text-xs ${
                          selected ? 'text-[#E7DEC9]/80' : 'text-[#4B5D60]'
                        }`}
                      >
                        {work.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Preview Panel + WhatsApp Export */}
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-[#07252B]/15 bg-[#07252B] p-6 text-[#F6EFE3] shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-[#C9A24D]/25 pb-3">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A24D]">
                  Live Bespoke Brief
                </span>
                <span className="text-xs text-[#E7DEC9]/75 tabular-nums">
                  Starting from ₹____
                </span>
              </div>

              {/* Dynamic SVG Couture Silhouette */}
              <div className="my-5 flex flex-col items-center justify-center rounded-sm border border-[#C9A24D]/20 bg-gradient-to-b from-[#0B3A42]/65 to-[#051B20] py-6">
                <CoutureSilhouettePreview
                  silhouette={activeOutfit.silhouette}
                  primary={activePalette.primary}
                  secondary={activePalette.secondary}
                  trim={activePalette.trim}
                  density={activeWork.density}
                />
                <div className="mt-2 flex items-center gap-2 text-xs text-[#E7DEC9]/80">
                  <span
                    style={{ backgroundColor: activePalette.primary }}
                    className="inline-block h-3 w-3 rounded-full border border-[#DFC075]/60"
                  />
                  <span>{activePalette.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeWork.id}</span>
                </div>
              </div>

              {/* Summary List */}
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#C9A24D]/20 pt-4 text-xs">
                <div>
                  <dt className="text-[#E7DEC9]/60">Silhouette</dt>
                  <dd className="mt-0.5 font-semibold text-[#F6EFE3]">{activeOutfit.label}</dd>
                </div>
                <div>
                  <dt className="text-[#E7DEC9]/60">Occasion</dt>
                  <dd className="mt-0.5 font-semibold text-[#F6EFE3]">{config.occasion}</dd>
                </div>
                <div>
                  <dt className="text-[#E7DEC9]/60">Silk Tone</dt>
                  <dd className="mt-0.5 font-semibold text-[#F6EFE3]">{activePalette.name}</dd>
                </div>
                <div>
                  <dt className="text-[#E7DEC9]/60">Craftsmanship</dt>
                  <dd className="mt-0.5 font-semibold text-[#DFC075]">{activeWork.id}</dd>
                </div>
              </dl>

              {/* Actions */}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    spawnTapRipple(e);
                    triggerHaptic(14);
                  }}
                  className="relative inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#C9A24D] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#07252B] transition-colors hover:bg-[#DFC075]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Summary to WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    onUseInForm(
                      `${activeOutfit.label} for ${config.occasion} · ${activePalette.name} · ${activeWork.id}`,
                      config.outfitType
                    );
                  }}
                  className="min-h-[44px] w-full rounded-sm border border-[#C9A24D]/45 px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F6EFE3] transition-colors hover:border-[#DFC075] hover:bg-[#C9A24D]/10"
                >
                  Attach to Callback Form
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
