import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

type Props = {
  src: string
  eyebrow: string
  title: React.ReactNode
  copy: React.ReactNode
  ctaLabel: string
  ctaTo: string
  side?: "left" | "right"
  poster?: string
}

/**
 * Full-height sticky scene where the same cream backdrop is preserved so the
 * transition from the previous section reads as one continuous take.
 * The video scrubs its own timeline according to scroll position — Apple-style.
 */
export default function ScrollScene({
  src, eyebrow, title, copy, ctaLabel, ctaTo, side = "left", poster,
}: Props) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const durationRef = useRef(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const t = useTransform(scrollYProgress, [0.05, 0.95], [0, 1])

  useMotionValueEvent(t, "change", (v) => {
    const video = videoRef.current
    if (!video || !durationRef.current) return
    const target = Math.max(0, Math.min(v, 1)) * durationRef.current
    if (Math.abs(video.currentTime - target) > 0.03) {
      try { video.currentTime = target } catch {}
    }
  })

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onMeta = () => {
      durationRef.current = v.duration || 0
      // seek to first frame so the poster hand-off is imperceptible
      try { v.currentTime = 0.01 } catch {}
    }
    v.addEventListener("loadedmetadata", onMeta)
    return () => v.removeEventListener("loadedmetadata", onMeta)
  }, [])

  const contentOpacity = useTransform(scrollYProgress, [0.15, 0.35, 0.75, 0.9], [0, 1, 1, 0])
  const contentY = useTransform(scrollYProgress, [0.15, 0.35], [40, 0])

  return (
    <section ref={sectionRef} className="relative w-full bg-cream" style={{ height: "220vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-cream">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          preload="auto"
          playsInline
          muted
          disablePictureInPicture
        />
        {/* Cream fades keep the section anchored to #FAF8F5 so transitions between scenes feel like one continuous white take. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cream to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-cream via-cream/80 to-transparent" aria-hidden="true" />

        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className={`relative z-10 mx-auto flex h-full max-w-6xl items-end px-6 pb-16 sm:px-10 sm:pb-20 md:items-center md:pb-0 ${side === "right" ? "md:justify-end" : ""}`}
        >
          <div className={`max-w-xl ${side === "right" ? "md:text-right md:items-end" : ""} flex flex-col`}>
            <p className="cursive text-olive-600 text-lg mb-3 flex items-center gap-2">
              {side !== "right" && <span className="inline-block h-px w-8 bg-olive-600/60" />}
              {eyebrow}
              {side === "right" && <span className="inline-block h-px w-8 bg-olive-600/60" />}
            </p>
            <h2 className="font-display text-forest-900 text-[clamp(2rem,5vw,4rem)] leading-[1.05]">{title}</h2>
            <p className="mt-4 text-ink-700 text-lg leading-relaxed">{copy}</p>
            <div className={`mt-8 ${side === "right" ? "md:self-end" : ""}`}>
              <Link
                to={ctaTo}
                className="group inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-cream text-[15px] font-semibold shadow-[0_10px_30px_-12px_rgba(46,74,59,0.55)] transition-all hover:bg-forest-700 hover:-translate-y-0.5"
              >
                {ctaLabel}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
