import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionEyebrow } from "./BentoCategories"

const TESTIMONIALS = [
  {
    name: "Marina R.",
    role: "Rio Vermelho",
    text: "Recebi o buquê e chorei — chegou fresquinho, com um bilhete escrito à mão. Virei cliente para o resto da vida.",
  },
  {
    name: "Ana e Diego",
    role: "Casamento no jardim",
    text: "Fizeram os arranjos do nosso casamento no jardim deles. Foi tudo lindo, sensível e cheirando a flor de laranjeira.",
  },
  {
    name: "Camila",
    role: "Barra da Lagoa",
    text: "O café com bolo de fubá cremoso no meio das plantas é meu ritual de sábado. Levo minha cachorrinha e ela ama.",
  },
  {
    name: "Rafael",
    role: "Presente para a mãe",
    text: "Comprei uma cesta de café da manhã da Bahia pra Floripa. Chegou perfeita, no horário. Minha mãe ligou emocionada.",
  },
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]

  useEffect(() => {
    const id = setInterval(() => setI(v => (v + 1) % TESTIMONIALS.length), 6500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative section-y overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] kraft-texture" aria-hidden="true" />
      <div className="mx-auto max-w-4xl px-6 sm:px-8 text-center">
        <SectionEyebrow>Quem já floriu com a gente</SectionEyebrow>
        <h2 className="mt-4 font-display text-forest-900 text-[clamp(2rem,4vw,3rem)]">
          Depoimentos de <span className="cursive text-olive-600">quem passou</span> pelo jardim
        </h2>

        <div className="relative mt-10 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl border border-kraft-100/60 bg-paper p-8 shadow-soft sm:p-10"
            >
              <Quote className="mx-auto text-olive-600/70" size={28} strokeWidth={1.4} />
              <blockquote className="mt-4 font-display italic text-forest-900 text-xl sm:text-2xl leading-snug">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6 flex flex-col items-center gap-1">
                <div className="flex gap-0.5 text-kraft-500">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-1 text-sm font-semibold text-forest-900">{t.name}</p>
                <p className="cursive text-xs text-ink-500">{t.role}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={() => setI(v => (v - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            aria-label="Depoimento anterior"
            className="grid size-9 place-items-center rounded-full border border-kraft-100/70 bg-cream text-forest-900 hover:bg-blush-50 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex items-center gap-1.5">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Ir para depoimento ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${idx === i ? "w-6 bg-forest-900" : "w-1.5 bg-forest-900/25"}`}
              />
            ))}
          </div>
          <button
            onClick={() => setI(v => (v + 1) % TESTIMONIALS.length)}
            aria-label="Próximo depoimento"
            className="grid size-9 place-items-center rounded-full border border-kraft-100/70 bg-cream text-forest-900 hover:bg-blush-50 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
