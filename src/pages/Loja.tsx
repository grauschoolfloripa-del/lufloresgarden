import { useMemo, useState, useEffect, useRef } from "react"
import { useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { Sparkles, Truck, HandHeart, LeafyGreen } from "lucide-react"
import ProductCard from "../components/ProductCard"
import { PRODUCTS, CATEGORY_META } from "../data/products"
import type { ProductCategory } from "../data/products"
import { cn } from "../lib/cn"

const CATS: (ProductCategory | "todos")[] = ["todos", "buques", "cestas", "plantas", "secos"]

const CAT_LABEL: Record<string, string> = {
  todos: "Todos",
  ...Object.fromEntries(Object.entries(CATEGORY_META).map(([k, v]) => [k, v.label])),
}

export default function Loja() {
  const { cat } = useParams<{ cat?: string }>()
  const initial = (cat && CATS.includes(cat as ProductCategory) ? cat : "todos") as (typeof CATS)[number]
  const [active, setActive] = useState<(typeof CATS)[number]>(initial)
  const [sort, setSort] = useState<"destaque" | "menor" | "maior">("destaque")

  const list = useMemo(() => {
    const filtered = active === "todos" ? PRODUCTS : PRODUCTS.filter(p => p.category === active)
    const sorted = [...filtered]
    if (sort === "menor") sorted.sort((a, b) => a.price - b.price)
    if (sort === "maior") sorted.sort((a, b) => b.price - a.price)
    if (sort === "destaque") sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    return sorted
  }, [active, sort])

  return (
    <>
      <LojaHero />

      <section className="bg-cream section-y">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-olive-600">
                <span className="h-px w-8 bg-olive-600/70" /> Nossa florada
              </p>
              <h1 className="mt-3 font-display text-forest-900 text-[clamp(2.2rem,5vw,3.8rem)] max-w-xl leading-[1.05]">
                {active === "todos" ? (
                  <>Explore <span className="cursive text-olive-600">tudo</span> que tem no jardim</>
                ) : (
                  <>
                    {CATEGORY_META[active].label}: <span className="cursive text-olive-600">selecionados a dedo</span>
                  </>
                )}
              </h1>
              {active !== "todos" && (
                <p className="mt-3 max-w-lg text-ink-700">{CATEGORY_META[active as ProductCategory].blurb}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-xs uppercase tracking-widest text-ink-500">Ordenar</label>
              <select
                id="sort"
                value={sort}
                onChange={e => setSort(e.target.value as typeof sort)}
                className="rounded-full border border-kraft-100 bg-paper px-4 py-2 text-sm text-forest-900 font-medium"
              >
                <option value="destaque">Destaques</option>
                <option value="menor">Menor preço</option>
                <option value="maior">Maior preço</option>
              </select>
            </div>
          </div>

          {/* filter chips */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATS.map(c => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  active === c
                    ? "bg-forest-900 text-cream shadow-soft"
                    : "border border-kraft-100 bg-paper text-ink-700 hover:bg-blush-50",
                )}
              >
                {CAT_LABEL[c]}
              </button>
            ))}
          </div>

          {/* product grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
        </div>
      </section>

      <Trust />
    </>
  )
}

function LojaHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [])

  return (
    <section className="relative h-[55vh] w-full overflow-hidden bg-cream">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/scroll-buque-montagem.mp4"
        preload="auto"
        autoPlay muted loop playsInline
        disablePictureInPicture
      />
      {/* Scrim claro atrás do texto — garante legibilidade mesmo se o vídeo ainda não carregou (fundo cream por baixo) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-transparent md:from-cream md:via-cream/70 md:to-transparent" aria-hidden="true" />
      {/* Gradientes nas bordas para transição suave */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cream/70 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream via-cream/85 to-transparent" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 sm:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-olive-600"
          >
            <Sparkles size={12} className="text-olive-600" /> Loja Lu Flores
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-4 font-display text-forest-900 text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.05]"
          >
            Flores frescas, plantas & <span className="cursive text-olive-600">presentes</span> pra qualquer motivo
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-ink-700 text-lg max-w-lg leading-relaxed"
          >
            Escolha a categoria, agende a data de entrega e escreva um recado à mão. A Lu prepara pessoalmente cada pedido.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function Trust() {
  const items = [
    { icon: <Truck size={20}/>, title: "Entrega no mesmo dia", copy: "Toda Florianópolis, dependendo da região e horário." },
    { icon: <HandHeart size={20}/>, title: "Cartão escrito à mão", copy: "Uma mensagem sua, caligrafada com carinho." },
    { icon: <LeafyGreen size={20}/>, title: "Flores da manhã", copy: "Escolhidas na feira ou colhidas no jardim antes do envio." },
  ]
  return (
    <section className="section-y bg-cream border-t border-kraft-100/60">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 grid gap-6 md:grid-cols-3">
        {items.map(it => (
          <div key={it.title} className="flex items-start gap-4 rounded-2xl bg-paper border border-kraft-100/60 p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-blush-50 text-forest-900">{it.icon}</span>
            <div>
              <p className="font-display text-forest-900">{it.title}</p>
              <p className="mt-1 text-sm text-ink-700">{it.copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
