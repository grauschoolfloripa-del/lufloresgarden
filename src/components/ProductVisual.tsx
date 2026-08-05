import type { ProductCategory } from "../data/products"

/**
 * Vector visuals used as placeholder art on product cards / hero.
 * All inherit currentColor so we can tint per-category via Tailwind.
 */
export function ProductVisual({ category, gradient, className = "" }: { category: ProductCategory; gradient: string; className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} ${className}`}>
      <div className="absolute inset-0 kraft-texture opacity-[0.08]" aria-hidden="true" />
      <div className="relative text-forest-900/85">
        {category === "buques" && <BouquetSVG />}
        {category === "cestas" && <BasketSVG />}
        {category === "plantas" && <PlantSVG />}
        {category === "secos" && <DrySVG />}
      </div>
    </div>
  )
}

const BouquetSVG = () => (
  <svg viewBox="0 0 200 220" width="70%" height="70%" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d="M100 210V120" />
      <path d="M100 200l-24 6M100 200l24 6" />
    </g>
    <g fill="currentColor" opacity="0.15">
      <circle cx="70" cy="80" r="26"/>
      <circle cx="130" cy="80" r="26"/>
      <circle cx="100" cy="52" r="26"/>
      <circle cx="86" cy="112" r="20"/>
      <circle cx="114" cy="112" r="20"/>
    </g>
    <g stroke="currentColor" strokeWidth="1.4">
      <circle cx="70" cy="80" r="26"/>
      <circle cx="130" cy="80" r="26"/>
      <circle cx="100" cy="52" r="26"/>
      <circle cx="86" cy="112" r="20"/>
      <circle cx="114" cy="112" r="20"/>
      <circle cx="100" cy="82" r="4" fill="currentColor"/>
      <circle cx="70" cy="80" r="4" fill="currentColor"/>
      <circle cx="130" cy="80" r="4" fill="currentColor"/>
      <circle cx="100" cy="52" r="4" fill="currentColor"/>
    </g>
    <path d="M55 140 Q100 155 145 140 L138 175 Q100 190 62 175 Z" fill="currentColor" opacity="0.14"/>
    <path d="M55 140 Q100 155 145 140 L138 175 Q100 190 62 175 Z" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

const BasketSVG = () => (
  <svg viewBox="0 0 220 200" width="70%" height="70%" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d="M30 90 Q110 40 190 90"/>
      <path d="M40 90 L58 180 Q110 195 162 180 L180 90"/>
      {Array.from({length: 8}).map((_,i) => (
        <line key={i} x1={50 + i*17} y1={95} x2={50 + i*17} y2={180}/>
      ))}
      <path d="M40 130 Q110 148 180 130"/>
      <path d="M45 160 Q110 178 175 160"/>
    </g>
    <g fill="currentColor" opacity="0.18">
      <circle cx="80" cy="70" r="14"/>
      <circle cx="115" cy="55" r="16"/>
      <circle cx="150" cy="72" r="14"/>
    </g>
    <g stroke="currentColor" strokeWidth="1.2">
      <circle cx="80" cy="70" r="14"/>
      <circle cx="115" cy="55" r="16"/>
      <circle cx="150" cy="72" r="14"/>
    </g>
  </svg>
)

const PlantSVG = () => (
  <svg viewBox="0 0 200 220" width="72%" height="72%" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M100 190V90"/>
      <path d="M100 90 Q60 60 55 30 Q80 55 100 90"/>
      <path d="M100 90 Q140 55 145 25 Q120 55 100 90"/>
      <path d="M100 120 Q70 100 45 90 Q80 105 100 120"/>
      <path d="M100 120 Q130 100 155 90 Q120 105 100 120"/>
      <path d="M100 150 Q75 140 55 145 Q85 148 100 150"/>
      <path d="M100 150 Q125 140 145 145 Q115 148 100 150"/>
    </g>
    <path d="M60 195 L140 195 L132 215 Q100 220 68 215 Z" fill="currentColor" opacity="0.16"/>
    <path d="M60 195 L140 195 L132 215 Q100 220 68 215 Z" stroke="currentColor" strokeWidth="1.4"/>
  </svg>
)

const DrySVG = () => (
  <svg viewBox="0 0 200 220" width="72%" height="72%" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M100 210 L100 60"/>
      <path d="M100 80 L84 40 M100 80 L116 40"/>
      <path d="M100 110 L70 78 M100 110 L130 78"/>
      <path d="M100 140 L64 118 M100 140 L136 118"/>
      <path d="M100 170 L74 158 M100 170 L126 158"/>
      <path d="M80 40 Q84 30 88 40 M112 40 Q116 30 120 40"/>
    </g>
    <path d="M60 200 Q100 214 140 200 L140 210 Q100 222 60 210 Z" fill="currentColor" opacity="0.18"/>
  </svg>
)
