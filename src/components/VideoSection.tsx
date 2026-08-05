import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

type Props = {
  src: string
  eyebrow: string
  title: React.ReactNode
  copy: React.ReactNode
  ctaLabel: string
  ctaTo: string
  align?: "left" | "right" | "center"
  poster?: string
}

/**
 * Full-viewport video section that autoplays muted-loop. Same cream backdrop
 * as its neighbours so the transition between adjacent sections reads as one
 * continuous white scene.
 */
export default function VideoSection({
  src, eyebrow, title, copy, ctaLabel, ctaTo, align = "left", poster,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => { /* browsers may block autoplay; the muted+loop combo usually passes */ })
  }, [])

  const alignClass =
    align === "right"  ? "md:justify-end md:text-right md:items-end"
    : align === "center" ? "md:justify-center md:text-center md:items-center"
    : ""

  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-cream">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        preload="auto"
        autoPlay muted loop playsInline
        disablePictureInPicture
      />
      {/* Cream fade so the video's whites bleed into the page's #FAF8F5 seam-lessly. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cream to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-cream via-cream/85 to-transparent" aria-hidden="true" />

      <div className={`relative z-10 mx-auto flex h-full max-w-6xl items-end px-6 pb-16 sm:px-10 sm:pb-24 md:items-center md:pb-0 ${alignClass}`}>
        <div className={`max-w-xl flex flex-col ${align === "right" ? "md:ml-auto" : ""} ${align === "center" ? "md:mx-auto" : ""}`}>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="cursive text-lg text-olive-600 mb-3 flex items-center gap-2"
          >
            <span className="inline-block h-px w-8 bg-olive-600/60" /> {eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-forest-900 text-[clamp(2.2rem,5.5vw,4.4rem)] leading-[1.02]"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-4 text-ink-700 text-lg leading-relaxed"
          >
            {copy}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className={`mt-8 ${align === "right" ? "md:self-end" : align === "center" ? "md:self-center" : ""}`}
          >
            <Link
              to={ctaTo}
              className="group inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-cream text-[15px] font-semibold shadow-[0_10px_30px_-12px_rgba(46,74,59,0.55)] transition-all hover:bg-forest-700 hover:-translate-y-0.5"
            >
              {ctaLabel}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
