import { useMemo, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { ChevronLeft, Heart, ShieldCheck, Truck, HandHeart, Minus, Plus, CalendarClock, Info } from "lucide-react"
import { findProduct, ADDONS, findAddons, PRODUCTS } from "../data/products"
import { ProductVisual } from "../components/ProductVisual"
import ProductCard from "../components/ProductCard"
import { brl, useCart } from "../lib/cart"
import { cn } from "../lib/cn"

export default function Produto() {
  const { slug = "" } = useParams<{ slug: string }>()
  const product = findProduct(slug)
  const navigate = useNavigate()
  const cart = useCart()

  const [qty, setQty] = useState(1)
  const [date, setDate] = useState<string>(() => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    return d.toISOString().slice(0, 10)
  })
  const [period, setPeriod] = useState<"manha" | "tarde">("manha")
  const [message, setMessage] = useState("")
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])

  const suggestedAddons = useMemo(() => findAddons(product?.addons ?? ADDONS.slice(0, 3).map(a => a.slug)), [product])
  const related = useMemo(() => product ? PRODUCTS.filter(p => p.slug !== product.slug && p.category === product.category).slice(0, 4) : [], [product])

  if (!product) {
    return (
      <section className="section-y min-h-[70vh] bg-cream">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="cursive text-olive-600">produto não encontrado</p>
          <h1 className="mt-2 font-display text-forest-900 text-3xl">Essa flor ainda não brotou por aqui</h1>
          <Link to="/loja" className="mt-6 inline-flex rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-cream">Ver a loja</Link>
        </div>
      </section>
    )
  }

  const addonSum = selectedAddons.reduce((s, sl) => s + (ADDONS.find(a => a.slug === sl)?.price ?? 0), 0)
  const unit = product.price + addonSum
  const total = unit * qty

  const toggleAddon = (slug: string) => setSelectedAddons(prev => prev.includes(slug) ? prev.filter(x => x !== slug) : [...prev, slug])

  const submit = () => {
    cart.add(product, {
      quantity: qty,
      addons: selectedAddons,
      deliveryDate: date,
      deliveryPeriod: period,
      cardMessage: message.trim() || undefined,
    })
  }

  return (
    <>
      <section className="bg-cream pt-28 pb-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-forest-900">
            <ChevronLeft size={16}/> voltar
          </button>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            {/* Visual */}
            <div className="flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <ProductVisual category={product.category} gradient={product.gradient} className="aspect-[4/5] w-full rounded-[2rem] shadow-soft" />
                <button aria-label="Favoritar" className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-cream/85 backdrop-blur text-forest-900 hover:bg-blush-50 shadow-soft">
                  <Heart size={16}/>
                </button>
              </motion.div>
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className={cn(
                    "aspect-square rounded-xl border cursor-pointer transition-colors",
                    i === 0 ? "border-forest-900" : "border-kraft-100",
                    `bg-gradient-to-br ${product.gradient}`,
                  )} />
                ))}
              </div>
            </div>

            {/* Info + form */}
            <div>
              <p className="cursive text-olive-600 text-lg">{product.category}</p>
              <h1 className="mt-1 font-display text-forest-900 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05]">{product.name}</h1>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-3xl text-forest-900">{brl(product.price)}</span>
                {product.compareAt && <span className="text-ink-500 line-through">{brl(product.compareAt)}</span>}
              </div>
              <p className="mt-5 text-ink-700 leading-relaxed">{product.description}</p>

              <div className="mt-8 rounded-3xl border border-kraft-100 bg-paper p-6 shadow-soft">
                {/* Date */}
                <label className="block">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest-900"><CalendarClock size={14}/> Data de entrega</span>
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                    <input
                      type="date"
                      value={date}
                      onChange={e => setDate(e.target.value)}
                      min={new Date().toISOString().slice(0, 10)}
                      className="flex-1 rounded-2xl border border-kraft-100 bg-cream px-4 py-3 text-sm text-forest-900"
                    />
                    <div className="inline-flex rounded-2xl border border-kraft-100 bg-cream p-1">
                      {(["manha", "tarde"] as const).map(p => (
                        <button
                          key={p}
                          onClick={() => setPeriod(p)}
                          className={cn(
                            "rounded-xl px-4 py-2 text-sm font-medium capitalize transition-colors",
                            period === p ? "bg-forest-900 text-cream" : "text-ink-700 hover:text-forest-900",
                          )}
                        >{p === "manha" ? "manhã" : "tarde"}</button>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 flex items-start gap-1.5 text-xs text-ink-500"><Info size={12} className="mt-0.5"/> Frete e disponibilidade calculados no carrinho conforme a região de Florianópolis.</p>
                </label>

                {/* Message */}
                <label className="block mt-6">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest-900"><HandHeart size={14}/> Mensagem no cartão</span>
                  <textarea
                    value={message}
                    onChange={e => setMessage(e.target.value.slice(0, 220))}
                    rows={3}
                    placeholder="Ex.: 'Feliz aniversário, mãe. Um beijo cheio de flor.'"
                    className="mt-3 w-full resize-none rounded-2xl border border-kraft-100 bg-cream px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/70"
                  />
                  <span className="mt-1 flex justify-between text-xs text-ink-500">
                    <span>Escrevemos à mão em nosso papel timbrado.</span>
                    <span>{message.length}/220</span>
                  </span>
                </label>

                {/* Addons */}
                {suggestedAddons.length > 0 && (
                  <div className="mt-6">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest-900">🎁 Turbine seu presente</p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {suggestedAddons.map(a => {
                        const active = selectedAddons.includes(a.slug)
                        return (
                          <li key={a.slug}>
                            <button
                              onClick={() => toggleAddon(a.slug)}
                              className={cn(
                                "flex w-full items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 text-left transition-colors",
                                active ? "border-forest-900 bg-blush-50" : "border-kraft-100 bg-cream hover:bg-blush-50/60",
                              )}
                            >
                              <span className="flex items-center gap-2 text-sm">
                                <span aria-hidden="true">{a.icon}</span>
                                <span className="text-ink-900">{a.name}</span>
                              </span>
                              <span className="text-sm font-semibold text-forest-900">+ {brl(a.price)}</span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}

                {/* Quantity + CTA */}
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="inline-flex items-center gap-1 rounded-full border border-kraft-100 bg-cream self-start">
                    <button onClick={() => setQty(q => Math.max(1, q - 1))} className="grid size-10 place-items-center text-forest-900 hover:bg-blush-50 rounded-l-full" aria-label="Diminuir">
                      <Minus size={14}/>
                    </button>
                    <span className="w-8 text-center text-sm">{qty}</span>
                    <button onClick={() => setQty(q => q + 1)} className="grid size-10 place-items-center text-forest-900 hover:bg-blush-50 rounded-r-full" aria-label="Aumentar">
                      <Plus size={14}/>
                    </button>
                  </div>
                  <button
                    onClick={submit}
                    className="flex-1 rounded-full bg-forest-900 px-6 py-3.5 text-sm font-semibold text-cream shadow-[0_10px_30px_-12px_rgba(46,74,59,0.55)] hover:bg-forest-700 transition-all"
                  >
                    Adicionar ao carrinho · {brl(total)}
                  </button>
                </div>
              </div>

              <ul className="mt-8 grid gap-3 sm:grid-cols-3 text-sm text-ink-700">
                <li className="flex items-start gap-2"><Truck size={16} className="mt-0.5 text-olive-600"/>Entrega hoje em Floripa</li>
                <li className="flex items-start gap-2"><ShieldCheck size={16} className="mt-0.5 text-olive-600"/>Garantia de frescor 48h</li>
                <li className="flex items-start gap-2"><HandHeart size={16} className="mt-0.5 text-olive-600"/>Cartão escrito à mão</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream section-y border-t border-kraft-100/60">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="flex items-end justify-between">
              <h2 className="font-display text-forest-900 text-[clamp(1.6rem,3vw,2.4rem)]">Você também vai amar</h2>
              <Link to="/loja" className="text-sm font-semibold text-forest-900 hover:text-olive-600">Ver a loja completa →</Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
