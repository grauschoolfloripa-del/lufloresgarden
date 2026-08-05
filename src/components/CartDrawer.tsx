import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import { X, Trash2, Minus, Plus, ShoppingBag, Truck } from "lucide-react"
import { brl, useCart, useCartTotals, SHIPPING, lineTotal, findRegion } from "../lib/cart"
import { ADDONS } from "../data/products"
import { SITE } from "../lib/site"

export default function CartDrawer() {
  const { open, setOpen, lines, remove, updateQty, clear } = useCart()
  const [region, setRegion] = useState<string | null>(null)
  const totals = useCartTotals(region)
  const activeRegion = region ? findRegion(region) : null

  const waMessage = useMemo(() => {
    const parts = [
      "Olá, Lu! Gostaria de fazer este pedido:",
      "",
      ...lines.map(l => `• ${l.quantity}× ${l.name} — ${brl(lineTotal(l))}${l.addons.length ? ` (add: ${l.addons.map(s => ADDONS.find(a => a.slug === s)?.name).filter(Boolean).join(", ")})` : ""}`),
      "",
      `Subtotal: ${brl(totals.subtotal)}`,
      activeRegion ? `Entrega em ${activeRegion.name}: ${brl(activeRegion.fee)} (${activeRegion.eta})` : "Sem região selecionada",
      `Total: ${brl(totals.total)}`,
    ]
    return parts.join("\n")
  }, [lines, totals, activeRegion])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] bg-ink-900/50 backdrop-blur-sm"
          />
          <motion.aside
            key="drawer"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 220, damping: 30 }}
            className="fixed right-0 top-0 z-[75] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
            aria-label="Carrinho"
          >
            <header className="flex items-center justify-between border-b border-kraft-100 px-6 py-4">
              <div className="flex items-center gap-2 text-forest-900">
                <ShoppingBag size={18}/>
                <h2 className="font-display text-xl">Seu carrinho</h2>
                <span className="text-sm text-ink-500">({totals.count})</span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Fechar carrinho" className="grid size-9 place-items-center rounded-full border border-kraft-100 hover:bg-blush-50 text-forest-900">
                <X size={16}/>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {lines.length === 0 ? (
                <EmptyCart />
              ) : (
                <ul className="space-y-4">
                  {lines.map((l, i) => (
                    <li key={i} className={`flex gap-3 rounded-2xl border border-kraft-100 bg-paper p-3`}>
                      <div className={`grid size-20 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${l.gradient} text-forest-900/80 font-display text-lg`}>
                        {l.name.split(" ").slice(-1)[0][0]}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-forest-900 leading-tight">{l.name}</p>
                            {l.addons.length > 0 && (
                              <p className="mt-0.5 text-xs text-ink-500">+ {l.addons.map(s => ADDONS.find(a => a.slug === s)?.name).filter(Boolean).join(", ")}</p>
                            )}
                            {l.deliveryDate && (
                              <p className="mt-0.5 text-xs text-olive-600">Entrega em {new Date(l.deliveryDate).toLocaleDateString("pt-BR")} · {l.deliveryPeriod === "tarde" ? "tarde" : "manhã"}</p>
                            )}
                          </div>
                          <button onClick={() => remove(i)} aria-label="Remover" className="text-ink-500 hover:text-red-700">
                            <Trash2 size={16}/>
                          </button>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center gap-1 rounded-full border border-kraft-100 bg-cream">
                            <button onClick={() => updateQty(i, l.quantity - 1)} className="grid size-7 place-items-center text-forest-900 hover:bg-blush-50 rounded-l-full" aria-label="Diminuir">
                              <Minus size={12}/>
                            </button>
                            <span className="w-6 text-center text-sm">{l.quantity}</span>
                            <button onClick={() => updateQty(i, l.quantity + 1)} className="grid size-7 place-items-center text-forest-900 hover:bg-blush-50 rounded-r-full" aria-label="Aumentar">
                              <Plus size={12}/>
                            </button>
                          </div>
                          <span className="font-display text-forest-900">{brl(lineTotal(l))}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {lines.length > 0 && (
                <div className="mt-6 rounded-2xl border border-kraft-100 bg-paper p-4">
                  <h3 className="flex items-center gap-2 font-display text-forest-900">
                    <Truck size={16}/> Entrega em Florianópolis
                  </h3>
                  <p className="mt-1 text-xs text-ink-500">Selecione a região para calcularmos o frete.</p>
                  <div className="mt-3 grid gap-2">
                    {SHIPPING.map(r => (
                      <label key={r.slug} className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2 text-sm transition-colors ${region === r.slug ? "border-forest-900 bg-blush-50" : "border-kraft-100 bg-cream hover:bg-blush-50/60"}`}>
                        <div className="flex items-start gap-2">
                          <input
                            type="radio"
                            name="region"
                            value={r.slug}
                            checked={region === r.slug}
                            onChange={() => setRegion(r.slug)}
                            className="mt-1 accent-forest-900"
                          />
                          <div>
                            <p className="font-semibold text-forest-900">{r.name}</p>
                            <p className="text-xs text-ink-500">{r.eta}</p>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-forest-900">{r.fee === 0 ? "Grátis" : brl(r.fee)}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {lines.length > 0 && (
              <footer className="border-t border-kraft-100 bg-paper px-6 py-5">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-ink-700"><span>Subtotal</span><span>{brl(totals.subtotal)}</span></div>
                  <div className="flex justify-between text-ink-700"><span>Entrega</span><span>{region ? brl(totals.shipping) : "—"}</span></div>
                  <div className="flex justify-between pt-2 font-display text-lg text-forest-900">
                    <span>Total</span><span>{brl(totals.total)}</span>
                  </div>
                </div>
                <a
                  href={SITE.waLink(waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-cream hover:bg-forest-700"
                >
                  Finalizar pedido no WhatsApp
                </a>
                <button
                  onClick={clear}
                  className="mt-2 w-full text-xs text-ink-500 hover:text-red-700"
                >Esvaziar carrinho</button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function EmptyCart() {
  const { setOpen } = useCart()
  return (
    <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-kraft-300 bg-paper p-8 text-center">
      <div className="grid size-14 place-items-center rounded-full bg-blush-50 text-forest-900">
        <ShoppingBag size={20}/>
      </div>
      <h3 className="mt-4 font-display text-forest-900 text-lg">Seu carrinho está esperando florir</h3>
      <p className="mt-1 text-sm text-ink-500">Escolha um buquê, uma planta ou uma cesta para começar.</p>
      <Link to="/loja" onClick={() => setOpen(false)} className="mt-4 inline-flex rounded-full bg-forest-900 px-4 py-2 text-sm font-semibold text-cream hover:bg-forest-700">
        Explorar a loja
      </Link>
    </div>
  )
}
