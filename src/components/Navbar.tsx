import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Flower2, ShoppingBag } from "lucide-react"
import { cn } from "../lib/cn"
import { SITE } from "../lib/site"
import { useCart } from "../lib/cart"

const NAV = [
  { to: "/", label: "Início" },
  { to: "/loja", label: "Loja" },
  { to: "/cafe", label: "Café" },
  { to: "/agenda", label: "Agenda" },
  { to: "/sobre", label: "Sobre" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const cart = useCart()
  const cartCount = cart.lines.reduce((s, l) => s + l.quantity, 0)
  const onHome = location.pathname === "/"

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    handler()
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])

  const solid = scrolled || !onHome || open

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "backdrop-blur-md bg-[color:var(--color-cream)]/85 border-b border-kraft-100/60 shadow-[0_2px_20px_-12px_rgba(46,74,59,0.15)]"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className={cn(
            "grid size-9 place-items-center rounded-full transition-colors",
            solid ? "bg-forest-900 text-cream" : "bg-white/85 text-forest-900",
          )}>
            <Flower2 size={18} strokeWidth={1.6} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className={cn(
              "font-display text-[17px] tracking-tight",
              solid ? "text-forest-900" : "text-white drop-shadow-sm",
            )}>Lu Flores</span>
            <span className={cn(
              "cursive text-[11px] -mt-0.5",
              solid ? "text-olive-600" : "text-white/85",
            )}>garden · café</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                solid
                  ? isActive ? "text-forest-900" : "text-ink-700 hover:text-forest-900"
                  : isActive ? "text-white" : "text-white/80 hover:text-white",
              )}
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-olive-600"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={() => cart.setOpen(true)}
            aria-label={`Abrir carrinho (${cartCount})`}
            className={cn(
              "relative grid size-10 place-items-center rounded-full transition-all",
              solid ? "border border-kraft-100 bg-cream text-forest-900 hover:bg-blush-50" : "bg-white/85 text-forest-900 hover:bg-white",
            )}
          >
            <ShoppingBag size={16}/>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-[18px] h-[18px] place-items-center rounded-full bg-forest-900 px-1 text-[10px] font-semibold text-cream">
                {cartCount}
              </span>
            )}
          </button>
          <a
            href={SITE.waLink()}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-all",
              solid
                ? "bg-forest-900 text-cream hover:bg-forest-700"
                : "bg-white text-forest-900 hover:bg-blush-50",
            )}
          >
            Fale no WhatsApp
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={() => cart.setOpen(true)}
            aria-label={`Carrinho (${cartCount})`}
            className={cn(
              "relative grid size-10 place-items-center rounded-full",
              solid ? "border border-kraft-100 bg-cream text-forest-900" : "bg-white/85 text-forest-900",
            )}
          >
            <ShoppingBag size={16}/>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-[18px] h-[18px] place-items-center rounded-full bg-forest-900 px-1 text-[10px] font-semibold text-cream">
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            aria-label="Abrir menu"
            onClick={() => setOpen(o => !o)}
            className={cn(
              "grid size-10 place-items-center rounded-full",
              solid ? "bg-forest-900 text-cream" : "bg-white/85 text-forest-900",
            )}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-kraft-100/60 bg-cream"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => cn(
                    "rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                    isActive ? "bg-blush-50 text-forest-900" : "text-ink-700 hover:bg-cream",
                  )}
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={SITE.waLink()}
                target="_blank"
                rel="noreferrer"
                className="mt-2 rounded-2xl bg-forest-900 px-4 py-3 text-center text-sm font-semibold text-cream"
              >
                Fale no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
