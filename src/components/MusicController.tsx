import { motion } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

interface MusicControllerProps {
  visible: boolean
  isPlaying: boolean
  isMuted: boolean
  volume: number
  onTogglePlay: () => void
  onToggleMute: () => void
}

export function MusicController({
  visible,
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
}: MusicControllerProps) {
  if (!visible) return null

  const activeBars = isPlaying && !isMuted

  return (
    <motion.aside
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-[5.85rem] right-3 z-40 sm:top-[6.45rem] sm:right-6 lg:top-[6.6rem] lg:right-8 xl:right-12"
      aria-label="Kontrol musik latar"
    >
      <div className="liquid-glass crimson-rim flex items-center gap-2 rounded-full px-2.5 py-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.68),0_0_22px_rgba(229,9,36,0.18)] sm:gap-3 sm:px-3.5 sm:py-2">
        {/* Mini equalizer bars */}
        <div className="hidden h-4 items-end gap-[3px] pl-1 sm:flex" aria-hidden="true">
          {[0.45, 0.95, 0.65, 1].map((scale, idx) => (
            <motion.span
              key={idx}
              className="w-[3px] rounded-full bg-gradient-to-t from-[#A80016] to-[#E50924]"
              animate={
                activeBars
                  ? {
                      height: [`${Math.round(scale * 42)}%`, `${Math.round(scale * 100)}%`, `${Math.round(scale * 34)}%`],
                    }
                  : { height: '26%' }
              }
              transition={
                activeBars
                  ? {
                      duration: 0.8 + idx * 0.14,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                    }
                  : { duration: 0.2 }
              }
            />
          ))}
        </div>

        {/* Status label (compact on mobile, full on desktop/tablet) */}
        <div className="flex flex-col pl-1 pr-0.5 sm:pl-0 sm:pr-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E50924] sm:text-[12px] sm:tracking-[0.14em]">
            {isPlaying ? 'Soundtrack On' : 'Paused'}
          </span>
          <span className="hidden font-mono text-[12px] text-[#A1A1A1] sm:block">
            Vol {isMuted ? '0' : Math.round(volume * 100)}%
          </span>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E50924]/60 bg-[#E50924]/20 text-white transition hover:bg-[#E50924] active:scale-95 sm:h-10 sm:w-10"
          aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px] sm:h-4 sm:w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          className={`flex h-8 w-8 items-center justify-center rounded-full border transition active:scale-95 sm:h-10 sm:w-10 ${
            isMuted
              ? 'border-[#E50924] bg-[#E50924] text-white'
              : 'border-white/15 bg-white/[0.06] text-[#F5F5F5] hover:border-[#E50924]/60'
          }`}
          aria-label={isMuted ? 'Aktifkan suara musik' : 'Bisukan musik'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          )}
        </button>
      </div>
    </motion.aside>
  )
}
