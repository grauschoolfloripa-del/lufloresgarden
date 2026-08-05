import { createContext, useContext, useEffect, useMemo, useState } from "react"
import type { Product } from "../data/products"
import { ADDONS } from "../data/products"

export type CartLine = {
  productSlug: string
  name: string
  price: number
  gradient: string
  quantity: number
  addons: string[]        // addon slugs
  deliveryDate?: string   // yyyy-mm-dd
  deliveryPeriod?: "manha" | "tarde"
  cardMessage?: string
}

type CartState = {
  lines: CartLine[]
  open: boolean
  add: (product: Product, opts?: Partial<Omit<CartLine, "productSlug" | "name" | "price" | "gradient">>) => void
  remove: (idx: number) => void
  updateQty: (idx: number, qty: number) => void
  setOpen: (open: boolean) => void
  clear: () => void
}

const CartCtx = createContext<CartState | null>(null)

const STORAGE_KEY = "lu-flores-cart-v1"

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [open, setOpen] = useState(false)

  // hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setLines(JSON.parse(raw))
    } catch { /* ignore quota / parse errors */ }
  }, [])

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)) } catch {}
  }, [lines])

  const add: CartState["add"] = (product, opts) => {
    setLines(prev => [
      ...prev,
      {
        productSlug: product.slug,
        name: product.name,
        price: product.price,
        gradient: product.gradient,
        quantity: opts?.quantity ?? 1,
        addons: opts?.addons ?? [],
        deliveryDate: opts?.deliveryDate,
        deliveryPeriod: opts?.deliveryPeriod,
        cardMessage: opts?.cardMessage,
      },
    ])
    setOpen(true)
  }

  const remove = (idx: number) => setLines(prev => prev.filter((_, i) => i !== idx))
  const updateQty = (idx: number, qty: number) =>
    setLines(prev => prev.map((l, i) => (i === idx ? { ...l, quantity: Math.max(1, qty) } : l)))
  const clear = () => setLines([])

  const value: CartState = { lines, open, setOpen, add, remove, updateQty, clear }
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export function useCart() {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}

export function lineTotal(l: CartLine) {
  const addonsSum = l.addons.reduce((s, slug) => s + (ADDONS.find(a => a.slug === slug)?.price ?? 0), 0)
  return (l.price + addonsSum) * l.quantity
}

/* ---------- shipping ---------- */

export type ShippingRegion = {
  slug: string
  name: string
  fee: number
  eta: string
  neighborhoods: string[]
}

export const SHIPPING: ShippingRegion[] = [
  { slug: "leste",   name: "Leste da Ilha",   fee: 15, eta: "no mesmo dia (até 15h)", neighborhoods: ["Barra da Lagoa", "Rio Vermelho", "Lagoa da Conceição", "Rio Tavares", "Campeche"] },
  { slug: "norte",   name: "Norte da Ilha",   fee: 25, eta: "no mesmo dia (até 12h)", neighborhoods: ["Ingleses", "Canasvieiras", "Jurerê", "Santinho", "Ponta das Canas", "Praia Brava"] },
  { slug: "centro",  name: "Centro / Continente", fee: 30, eta: "no mesmo dia (até 12h)", neighborhoods: ["Centro", "Trindade", "Estreito", "Balneário", "Coqueiros", "Kobrasol"] },
  { slug: "sul",     name: "Sul da Ilha",     fee: 39, eta: "no mesmo dia (até 11h)", neighborhoods: ["Ribeirão da Ilha", "Pântano do Sul", "Armação", "Morro das Pedras"] },
  { slug: "retirada", name: "Retirar no Jardim", fee: 0, eta: "Rodovia João Gualberto Soares 17183 · Seg-Sáb 9h–18h", neighborhoods: [] },
]

export function findRegion(slug: string) {
  return SHIPPING.find(r => r.slug === slug)
}

export function useCartTotals(regionSlug: string | null) {
  const { lines } = useCart()
  return useMemo(() => {
    const subtotal = lines.reduce((s, l) => s + lineTotal(l), 0)
    const shipping = regionSlug ? (findRegion(regionSlug)?.fee ?? 0) : 0
    return { subtotal, shipping, total: subtotal + shipping, count: lines.reduce((s, l) => s + l.quantity, 0) }
  }, [lines, regionSlug])
}

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
