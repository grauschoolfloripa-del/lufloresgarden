import { useEffect, useRef } from "react"
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion"

type Props = {
  src: string
  poster?: string
  className?: string
  /** When true, video plays as an autoplay muted loop instead of scrubbing. */
  autoplay?: boolean
  children?: React.ReactNode
  /** Fraction of the video duration to consume across the whole section (0-1). */
  scrubRange?: [number, number]
  aria?: string
}

/**
 * Scroll-linked video that scrubs currentTime as the section moves through
 * the viewport. Falls back to a static poster if metadata never loads.
 * Every scene shares the same #FAF8F5 cream backdrop for visual continuity.
 */
export default function ScrollVideo({
  src, poster, className = "", autoplay = false, children,
  scrubRange = [0, 1], aria,
}: Props) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const durationRef = useRef(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const time = useTransform(scrollYProgress, [0, 1], scrubRange)

  useMotionValueEvent(time, "change", (v) => {
    const video = videoRef.current
    if (!video || autoplay || !durationRef.current) return
    const target = v * durationRef.current
    // small delta guard to avoid pointless seeks
    if (Math.abs(video.currentTime - target) > 0.03) {
      try { video.currentTime = target } catch { /* seek may fail before load */ }
    }
  })

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onMeta = () => { durationRef.current = v.duration || 0 }
    v.addEventListener("loadedmetadata", onMeta)
    if (autoplay) {
      v.muted = true
      v.play().catch(() => { /* browsers may block autoplay; ignore */ })
    }
    return () => v.removeEventListener("loadedmetadata", onMeta)
  }, [autoplay])

  return (
    <section
      ref={sectionRef}
      className={`relative w-full bg-cream ${className}`}
      aria-label={aria}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-cream">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          preload="auto"
          playsInline
          muted
          loop={autoplay}
          autoPlay={autoplay}
          disablePictureInPicture
        />
        {/* Warm cream vignette to keep whites reading as #FAF8F5 */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/20 via-transparent to-cream/60" aria-hidden="true" />
        {children}
      </div>
    </section>
  )
}
