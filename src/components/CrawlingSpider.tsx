import type { CSSProperties } from 'react'

export type SpiderMode = 'drop' | 'up-down' | 'left-to-right' | 'right-to-left'

interface CrawlingSpiderProps {
  mode: SpiderMode
  /** Visual style: metallic silver-white hero spider vs subtle smaller walker */
  variant?: 'silver' | 'walker'
  top?: string
  bottom?: string
  left?: string
  right?: string
  travelY?: number
  duration: number
  delay?: number
  /** Pixel size on desktop (or use responsiveClassName) */
  size?: number
  responsiveSizeClass?: string
  className?: string
}

/**
 * Realistic metallic silver-white spider SVG with subtle dark-crimson accents.
 * Two alternating leg groups move smoothly for natural lifelike motion.
 */
function SilverSpiderGlyph({
  size,
  responsiveSizeClass,
  variant = 'silver',
}: {
  size: number
  responsiveSizeClass?: string
  variant?: 'silver' | 'walker'
}) {
  const isHero = variant === 'silver'
  const legStroke = isHero ? '#d4d4d8' : '#a1a1aa'
  const jointStroke = isHero ? '#8f111f' : '#7f1d1d'
  const shellFill = isHero ? 'url(#silverShellGrad)' : '#27272a'
  const shellStroke = isHero ? '#f4f4f5' : '#a1a1aa'
  const abdFill = isHero ? 'url(#silverAbdGrad)' : '#1c1c20'
  const abdStroke = isHero ? '#e4e4e7' : '#d4d4d8'
  const markFill = isHero ? '#991b1b' : '#7f1d1d'

  const gradIdSuffix = isHero ? 'Hero' : 'Walk'

  return (
    <svg
      viewBox="0 0 64 64"
      width={responsiveSizeClass ? undefined : size}
      height={responsiveSizeClass ? undefined : size}
      data-spider-svg={variant}
      className={`block overflow-visible ${responsiveSizeClass ?? ''}`}
      style={{
        filter: isHero
          ? 'drop-shadow(0 0 10px rgba(244, 244, 245, 0.28)) drop-shadow(0 4px 12px rgba(0, 0, 0, 0.85))'
          : 'drop-shadow(0 0 6px rgba(212, 212, 216, 0.22)) drop-shadow(0 2px 5px rgba(0, 0, 0, 0.85))',
      }}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`silverShellGrad${gradIdSuffix}`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#fafafa" />
          <stop offset="48%" stopColor="#c4c4cc" />
          <stop offset="100%" stopColor="#52525b" />
        </radialGradient>
        <radialGradient id={`silverAbdGrad${gradIdSuffix}`} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#f4f4f5" />
          <stop offset="44%" stopColor="#b4b4bc" />
          <stop offset="82%" stopColor="#4f4f57" />
          <stop offset="100%" stopColor="#27272a" />
        </radialGradient>
      </defs>

      {/* Leg group A */}
      <g className="spider-legs-a">
        <g stroke={legStroke} strokeLinecap="round" strokeLinejoin="round">
          <path d="M27 25 L17 14 L10 5" strokeWidth={isHero ? '2.8' : '3.0'} />
          <path d="M39 29 L51 22 L59 14" strokeWidth={isHero ? '2.6' : '2.8'} />
          <path d="M25 33 L13 36 L6 46" strokeWidth={isHero ? '2.6' : '2.8'} />
          <path d="M37 36 L46 47 L52 59" strokeWidth={isHero ? '2.8' : '3.0'} />
        </g>
        {/* Subtle dark-crimson joint accents */}
        <g stroke={jointStroke} strokeLinecap="round" opacity="0.92">
          <path d="M18 15 L14 10" strokeWidth={isHero ? '1.3' : '1.4'} />
          <path d="M50 23 L55 18" strokeWidth={isHero ? '1.3' : '1.4'} />
          <path d="M14 36 L9 41" strokeWidth={isHero ? '1.3' : '1.4'} />
          <path d="M45 46 L49 53" strokeWidth={isHero ? '1.3' : '1.4'} />
        </g>
      </g>

      {/* Leg group B */}
      <g className="spider-legs-b">
        <g stroke={legStroke} strokeLinecap="round" strokeLinejoin="round">
          <path d="M37 25 L47 14 L54 5" strokeWidth={isHero ? '2.8' : '3.0'} />
          <path d="M25 29 L13 22 L5 14" strokeWidth={isHero ? '2.6' : '2.8'} />
          <path d="M39 33 L51 36 L58 46" strokeWidth={isHero ? '2.6' : '2.8'} />
          <path d="M27 36 L18 47 L12 59" strokeWidth={isHero ? '2.8' : '3.0'} />
        </g>
        <g stroke={jointStroke} strokeLinecap="round" opacity="0.92">
          <path d="M46 15 L50 10" strokeWidth={isHero ? '1.3' : '1.4'} />
          <path d="M14 23 L9 18" strokeWidth={isHero ? '1.3' : '1.4'} />
          <path d="M50 36 L55 41" strokeWidth={isHero ? '1.3' : '1.4'} />
          <path d="M19 46 L15 53" strokeWidth={isHero ? '1.3' : '1.4'} />
        </g>
      </g>

      {/* Pedipalps */}
      <path
        d="M29 21 L26 15 M35 21 L38 15"
        stroke={isHero ? '#e4e4e7' : '#a1a1aa'}
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Cephalothorax */}
      <ellipse
        cx="32"
        cy="26.5"
        rx="6.2"
        ry="6.4"
        fill={isHero ? shellFill : shellFill}
        stroke={shellStroke}
        strokeWidth="0.95"
      />
      {/* Tiny dark-red eye highlights */}
      <circle cx="29.6" cy="22.3" r="1.05" fill="#991b1b" />
      <circle cx="34.4" cy="22.3" r="1.05" fill="#991b1b" />

      {/* Abdomen */}
      <ellipse
        cx="32"
        cy="42"
        rx="8.6"
        ry="10.6"
        fill={isHero ? abdFill : abdFill}
        stroke={abdStroke}
        strokeWidth="1.0"
      />
      {/* Specular metallic reflection */}
      <ellipse
        cx="28.4"
        cy="37.8"
        rx="2.1"
        ry="4.8"
        fill="#ffffff"
        opacity={isHero ? '0.45' : '0.24'}
        transform="rotate(-12 28.4 37.8)"
      />
      {/* Subtle dark-crimson hourglass marking */}
      <path
        d="M29.4 36.8 L34.6 36.8 L32.8 41.8 L34.8 46.8 L29.2 46.8 L31.2 41.8 Z"
        fill={markFill}
      />
    </svg>
  )
}

export function CrawlingSpider({
  mode,
  variant = 'silver',
  top,
  bottom,
  left,
  right,
  travelY = 240,
  duration,
  delay = 0,
  size = 84,
  responsiveSizeClass,
  className = '',
}: CrawlingSpiderProps) {
  const vars = {
    '--spider-dur': `${duration}s`,
    '--spider-delay': `${delay}s`,
    '--spider-dist': `${travelY}px`,
  } as CSSProperties

  if (mode === 'left-to-right' || mode === 'right-to-left') {
    return (
      <div
        data-spider-actor={mode}
        style={{ top, bottom, left: 0 }}
        className={`pointer-events-none absolute w-full ${className}`}
        aria-hidden="true"
      >
        <div
          style={vars}
          className={
            mode === 'left-to-right'
              ? 'spider-walk-ltr inline-block will-change-transform'
              : 'spider-walk-rtl inline-block will-change-transform'
          }
        >
          <SilverSpiderGlyph
            size={size}
            responsiveSizeClass={responsiveSizeClass}
            variant={variant}
          />
        </div>
      </div>
    )
  }

  if (mode === 'drop') {
    return (
      <div
        data-spider-actor="drop"
        style={{ top, bottom, left, right }}
        className={`pointer-events-none absolute flex flex-col items-center ${className}`}
        aria-hidden="true"
      >
        {/* Thin white/silver silk thread */}
        <div
          style={{ ...vars, height: `${travelY}px` }}
          className="spider-drop-thread w-[1.5px] bg-gradient-to-b from-white/80 via-[#e4e4e7]/75 to-[#d4d4d8]/55 shadow-[0_0_6px_rgba(255,255,255,0.3)]"
        />
        <div
          style={{ ...vars, top: -size * 0.22 }}
          className="spider-drop-body absolute will-change-transform"
        >
          <SilverSpiderGlyph
            size={size}
            responsiveSizeClass={responsiveSizeClass}
            variant={variant}
          />
        </div>
      </div>
    )
  }

  // up-down climbing mode
  return (
    <div
      data-spider-actor="up-down"
      style={{ top, bottom, left, right }}
      className={`pointer-events-none absolute flex flex-col items-center ${className}`}
      aria-hidden="true"
    >
      <div
        style={{ height: `${travelY + size}px` }}
        className="w-px bg-gradient-to-b from-transparent via-[#d4d4d8]/45 to-transparent"
      />
      <div
        style={{ ...vars, top: 0 }}
        className="spider-climb-ud absolute will-change-transform"
      >
        <SilverSpiderGlyph
          size={size}
          responsiveSizeClass={responsiveSizeClass}
          variant={variant}
        />
      </div>
    </div>
  )
}
