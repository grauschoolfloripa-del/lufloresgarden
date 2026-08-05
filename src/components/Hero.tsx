import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Coffee } from "lucide-react"
import { SITE } from "../lib/site"

/**
 * Hero: full-screen video "flowers growing" on a cream background.
 * Video autoplays muted-loop; we also expose beats so line icons animate
 * in sync with the visual peaks (petal, leaf, butterfly).
 */
export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [])

  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-cream" aria-label="Lu Flores Garden">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/hero-flores-brotando.mp4"
        preload="auto"
        autoPlay muted loop playsInline
        disablePictureInPicture
      />
      {/* Subtle cream tint keeps whites of the video coherent with page bg */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/10 via-cream/0 to-cream/80" aria-hidden="true" />

      {/* Line icons sync-fading with visual beats */}
      <BeatIcons />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-start justify-end px-6 pb-16 sm:px-10 sm:pb-24 md:justify-center md:pb-0">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="cursive text-forest-900/85 text-lg mb-4 flex items-center gap-2"
        >
          <span className="inline-block h-px w-8 bg-olive-600/60" /> Floricultura · Garden · Café
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-forest-900 text-[clamp(2.6rem,7vw,5.5rem)] leading-[1.02] tracking-tight max-w-3xl"
        >
          Um jardim onde <span className="cursive text-olive-600">as flores</span> encontram o café da tarde
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-5 max-w-xl text-ink-700 text-lg"
        >
          {SITE.slogan} — buquês, plantas, presentes e um café pet friendly no jardim, na {SITE.addressShort}.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Link
            to="/loja"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-cream text-[15px] font-semibold shadow-[0_10px_30px_-12px_rgba(46,74,59,0.55)] transition-all hover:bg-forest-700 hover:-translate-y-0.5"
          >
            Compre Flores Online
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/cafe"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/20 bg-cream/70 backdrop-blur px-6 py-3.5 text-forest-900 text-[15px] font-semibold hover:bg-cream hover:-translate-y-0.5 transition-all"
          >
            <Coffee size={17} strokeWidth={1.7} />
            Conheça Nosso Café no Jardim
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 text-forest-900/60"
      >
        <span className="text-[11px] tracking-[0.28em] uppercase">role para florir</span>
        <span className="relative block h-8 w-[1px] overflow-hidden bg-forest-900/20">
          <span className="absolute inset-x-0 top-0 h-3 bg-forest-900/70 animate-[scrollcue_1.8s_ease-in-out_infinite]" />
        </span>
        <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}60%{transform:translateY(100%)}100%{transform:translateY(100%)}}`}</style>
      </motion.div>
    </section>
  )
}

function BeatIcons() {
  const beats = [
    { d: 1.2, x: "6%",  y: "22%", el: <Petal /> },
    { d: 2.0, x: "88%", y: "30%", el: <Leaf /> },
    { d: 3.0, x: "80%", y: "70%", el: <Butterfly /> },
    { d: 3.8, x: "12%", y: "72%", el: <Sprig /> },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] hidden md:block">
      {beats.map((b, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0, 0.85, 0.7], y: [10, 0, -6] }}
          transition={{ delay: b.d, duration: 2.2, times: [0, 0.4, 1], ease: "easeOut" }}
          className="absolute text-forest-900/70"
          style={{ left: b.x, top: b.y }}
        >
          {b.el}
        </motion.div>
      ))}
    </div>
  )
}

const Petal = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path d="M20 5c5 6 10 10 10 15s-5 10-10 10-10-5-10-10 5-9 10-15z" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="20" cy="22" r="2.5" stroke="currentColor" strokeWidth="1.2" />
  </svg>
)
const Leaf = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path d="M6 34c0-14 12-26 32-28-2 20-14 32-28 32-2 0-4 0-4-4z" stroke="currentColor" strokeWidth="1.2" />
    <path d="M8 36 30 12" stroke="currentColor" strokeWidth="1.2" />
  </svg>
)
const Butterfly = () => (
  <svg width="48" height="42" viewBox="0 0 48 42" fill="none">
    <path d="M24 8v26M10 10c-8 4-8 18 0 22 6-2 10-8 14-11-4-3-8-9-14-11zm28 0c8 4 8 18 0 22-6-2-10-8-14-11 4-3 8-9 14-11z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
)
const Sprig = () => (
  <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
    <path d="M21 36V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M21 16c4-3 8-3 12-1M21 22c-5-3-9-3-13-1M21 28c4-2 7-2 10-1M21 12c-3-2-6-2-9-1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
)
