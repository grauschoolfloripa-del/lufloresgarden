import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight, Plus } from "lucide-react"
import { ProductVisual } from "./ProductVisual"
import type { Product } from "../data/products"
import { brl, useCart } from "../lib/cart"

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const cart = useCart()

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: -py * 6, y: px * 8 })
  }
  const onLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.04 }}
      className="group relative"
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative flex flex-col overflow-hidden rounded-3xl border border-kraft-100/60 bg-paper p-3 shadow-soft transition-shadow duration-500 group-hover:shadow-lift"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: "preserve-3d", transition: "transform 200ms ease-out" }}
      >
        <Link to={`/loja/produto/${product.slug}`} className="block" style={{ transform: "translateZ(24px)" }}>
          <ProductVisual category={product.category} gradient={product.gradient} className="aspect-[4/5] w-full" />
        </Link>
        <div className="flex flex-1 flex-col p-4" style={{ transform: "translateZ(18px)" }}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-lg leading-tight text-forest-900">
                <Link to={`/loja/produto/${product.slug}`} className="hover:text-olive-600 transition-colors">
                  {product.name}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-ink-700 line-clamp-2">{product.short}</p>
            </div>
            <Link
              to={`/loja/produto/${product.slug}`}
              aria-label={`Ver ${product.name}`}
              className="grid size-8 shrink-0 place-items-center rounded-full bg-blush-50 text-forest-900 opacity-0 -translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-y-0"
            >
              <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl text-forest-900">{brl(product.price)}</span>
              {product.compareAt && (
                <span className="text-xs text-ink-500 line-through">{brl(product.compareAt)}</span>
              )}
            </div>
            <button
              onClick={() => cart.add(product)}
              aria-label={`Adicionar ${product.name} ao carrinho`}
              className="inline-flex items-center gap-1.5 rounded-full bg-forest-900 px-3 py-1.5 text-xs font-semibold text-cream hover:bg-forest-700 transition-colors"
            >
              <Plus size={14}/> Adicionar
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
