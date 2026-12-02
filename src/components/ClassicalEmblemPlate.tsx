import type { ShanHaiEntity } from '../types/atlas';

interface ClassicalEmblemPlateProps {
  entity: ShanHaiEntity;
}

/**
 * Handcrafted museum-grade woodblock monograph plate for entities without
 * generated scroll paintings (and resilient fallback for image slots).
 */
export function ClassicalEmblemPlate({ entity }: ClassicalEmblemPlateProps) {
  const isLocation = entity.category === 'location';
  const isWater = entity.category === 'water';

  return (
    <div
      className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden border border-[#D8CEBC] bg-[#EFE8D8] p-6 select-none"
      role="img"
      aria-label={`Classical archival woodblock plate for ${entity.nameEn} (${entity.nameZh})`}
    >
      {/* Subtle mineral-silk vignette & fine double hairline border */}
      <svg
        viewBox="0 0 480 360"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`silk-grad-${entity.id}`} cx="50%" cy="46%" r="65%">
            <stop offset="0%" stopColor="#F8F4EA" />
            <stop offset="100%" stopColor="#E4DAC3" />
          </radialGradient>
        </defs>
        <rect width="480" height="360" fill={`url(#silk-grad-${entity.id})`} />

        {/* Double classical cartographic scroll frame */}
        <rect
          x="16"
          y="16"
          width="448"
          height="328"
          fill="none"
          stroke="#B9AC94"
          strokeWidth="1.2"
        />
        <rect
          x="22"
          y="22"
          width="436"
          height="316"
          fill="none"
          stroke="#CFC4AE"
          strokeWidth="0.75"
        />

        {/* Stylized mineral mountain ridge, sacred water waves, or celestial compass engraving */}
        {isWater ? (
          <g opacity="0.28" stroke="#26545C" fill="none" strokeWidth="1.35">
            <path d="M 48 258 Q 96 226 144 258 T 240 258 T 336 258 T 432 258" />
            <path d="M 48 276 Q 96 244 144 276 T 240 276 T 336 276 T 432 276" stroke="#2E5E4E" />
            <path d="M 64 294 Q 112 266 160 294 T 256 294 T 352 294 T 416 294" stroke="#8C7E68" strokeWidth="0.95" />
          </g>
        ) : isLocation ? (
          <g opacity="0.24" stroke="#24465A" fill="none" strokeWidth="1.4">
            <path d="M 48 272 Q 116 172 178 242 T 296 154 T 432 272" />
            <path d="M 88 286 Q 176 200 246 252 T 396 286" stroke="#2E5E4E" />
            <line x1="48" y1="296" x2="432" y2="296" stroke="#8C7E68" strokeWidth="0.9" />
          </g>
        ) : (
          <g opacity="0.22" stroke="#5A5247" fill="none" strokeWidth="1.1">
            <circle cx="240" cy="176" r="102" strokeDasharray="3 5" />
            <circle cx="240" cy="176" r="76" stroke="#2E5E4E" />
            <path d="M 62 176 H 124 M 356 176 H 418" />
            <path d="M 240 44 V 66 M 240 286 V 312" />
          </g>
        )}

        {/* Corner fretwork ticks */}
        <g stroke="#9A8C75" strokeWidth="1.2" fill="none">
          <path d="M 22 38 H 38 V 22" />
          <path d="M 458 38 H 442 V 22" />
          <path d="M 22 322 H 38 V 338" />
          <path d="M 458 322 H 442 V 338" />
        </g>
      </svg>

      {/* Center classical calligraphy & monograph accession details */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="font-mono-tabular text-[11px] tracking-[0.22em] text-[#7A7164]">
          {entity.catalogNumber}
        </span>

        <div className="mt-3 flex items-center gap-4">
          <p className="font-classical text-5xl font-semibold tracking-[0.14em] text-[#1A1815] sm:text-6xl">
            {entity.nameZh}
          </p>
        </div>

        <p className="mt-3 font-display text-xl italic text-[#4B443B]">{entity.pinyin}</p>

        {/* Traditional square cinnabar seal stamp */}
        <div
          className="mt-4 flex h-9 w-9 items-center justify-center border border-[#A62B22] bg-[#A62B22]/8 font-classical text-xs font-semibold text-[#A62B22]"
          aria-hidden="true"
        >
          山海
        </div>
      </div>

      <span className="absolute bottom-4 left-7 font-classical text-xs text-[#6B6256]">
        {entity.chapterZh}
      </span>
      <span className="absolute right-7 bottom-4 text-[11px] text-[#6B6256]">
        {isWater ? 'Sacred Waters' : isLocation ? 'Sacred Topography' : 'Mythical Bestiary'}
      </span>
    </div>
  );
}
