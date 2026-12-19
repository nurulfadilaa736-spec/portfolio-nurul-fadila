import { RealisticCornerWeb } from './AboutSpiderAtmosphere'
import { CrawlingSpider } from './CrawlingSpider'

/**
 * Refined spider ambient layer:
 * - Exactly ONE large metallic silver-white hanging spider on the LEFT edge.
 * - Only TWO subtle smaller walking spiders on the far bottom/right edges.
 * - Strictly pointer-events-none and below Navbar (z-50) & MusicController (z-40).
 */
export function SpiderAmbientDecor() {
  return (
    <div
      data-spider-layer="true"
      className="pointer-events-none fixed inset-0 z-[35] overflow-hidden"
      aria-hidden="true"
    >
      {/* Thin subtle dark-red corner webs at viewport corners */}
      <div className="absolute top-0 left-0 h-[145px] w-[145px] opacity-40 sm:h-[205px] sm:w-[205px]">
        <RealisticCornerWeb gradId="globalWebTL" className="h-full w-full" />
      </div>

      <div className="absolute right-0 bottom-0 h-[145px] w-[145px] opacity-38 sm:h-[205px] sm:w-[205px]">
        <RealisticCornerWeb
          gradId="globalWebBR"
          className="h-full w-full -scale-x-100 -scale-y-100"
        />
      </div>

      {/* SOLE HANGING HERO SPIDER — left side, metallic silver-white with dark-crimson accent, ~2.5x larger */}
      <CrawlingSpider
        mode="drop"
        variant="silver"
        top="0px"
        left="14px"
        travelY={260}
        duration={22}
        delay={-5}
        size={86}
        responsiveSizeClass="h-[58px] w-[58px] sm:h-[78px] sm:w-[78px] lg:h-[88px] lg:w-[88px]"
      />

      {/* Subtle small walking spider #1: bottom edge left -> right */}
      <CrawlingSpider
        mode="left-to-right"
        variant="walker"
        bottom="10px"
        duration={30}
        delay={-8}
        size={26}
      />

      {/* Subtle small walking spider #2: far right edge up-down */}
      <CrawlingSpider
        mode="up-down"
        variant="walker"
        top="42%"
        right="12px"
        travelY={190}
        duration={24}
        delay={-6}
        size={24}
        className="hidden sm:flex"
      />
    </div>
  )
}
