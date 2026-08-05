import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Flower, Gift, Sprout, Wheat, ArrowUpRight } from "lucide-react"

type Cat = {
  slug: string
  title: string
  tagline: string
  icon: React.ReactNode
  bg: string
  span: string
  accent: string
}

const CATS: Cat[] = [
  {
    slug: "buques",
    title: "Buquês",
    tagline: "Flores frescas montadas à mão, para todo tipo de recado.",
    icon: <Flower size={22} strokeWidth={1.6} />,
    bg: "from-blush-100 to-blush-50",
    span: "md:col-span-2 md:row-span-2",
    accent: "text-forest-900",
  },
  {
    slug: "cestas",
    title: "Cestas de Café da Manhã",
    tagline: "Uma surpresa gostosa na porta de quem você ama.",
    icon: <Gift size={22} strokeWidth={1.6} />,
    bg: "from-kraft-100 to-cream",
    span: "md:col-span-2",
    accent: "text-wood-700",
  },
  {
    slug: "plantas",
    title: "Plantas & Jardim",
    tagline: "Do vaso de janela ao paisagismo — nosso garden completo.",
    icon: <Sprout size={22} strokeWidth={1.6} />,
    bg: "from-[#e7efe0] to-cream",
    span: "md:col-span-1 md:row-span-1",
    accent: "text-olive-600",
  },
  {
    slug: "secos",
    title: "Arranjos Secos",
    tagline: "Composições duradouras em tons naturais.",
    icon: <Wheat size={22} strokeWidth={1.6} />,
    bg: "from-[#efe6d6] to-cream",
    span: "md:col-span-1",
    accent: "text-wood-700",
  },
]

export default function BentoCategories() {
  return (
    <section className="relative bg-cream section-y">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionEyebrow>Categorias em destaque</SectionEyebrow>
        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-forest-900 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] max-w-2xl">
            Pra cada <span className="cursive text-olive-600">ocasião</span>, uma Lu Flores
          </h2>
          <Link
            to="/loja"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-olive-600 transition-colors"
          >
            Ver a loja completa <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-4 md:auto-rows-[minmax(180px,1fr)]">
          {CATS.map((c, i) => (
            <BentoCard key={c.slug} cat={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function BentoCard({ cat, index }: { cat: Cat; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`relative ${cat.span}`}
    >
      <Link
        to={`/loja/${cat.slug}`}
        className={`group relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-3xl border border-kraft-100/70 bg-gradient-to-br ${cat.bg} p-6 shadow-soft card-lift`}
        style={{ perspective: "1000px" }}
      >
        {/* Kraft-paper microtexture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] kraft-texture" aria-hidden="true" />

        <div className="flex items-start justify-between">
          <span className={`grid size-11 place-items-center rounded-2xl bg-cream/85 ${cat.accent} shadow-soft`}>
            {cat.icon}
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-cream/60 text-forest-900 opacity-0 -translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-y-0">
            <ArrowUpRight size={16} />
          </span>
        </div>

        <div>
          <h3 className="font-display text-forest-900 text-2xl">{cat.title}</h3>
          <p className="mt-1.5 text-sm text-ink-700/85 max-w-[36ch]">{cat.tagline}</p>
        </div>
      </Link>
    </motion.div>
  )
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-olive-600">
      <span className="h-px w-8 bg-olive-600/70" />
      {children}
    </p>
  )
}
