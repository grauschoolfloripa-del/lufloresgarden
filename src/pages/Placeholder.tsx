import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Sparkles } from "lucide-react"

export default function Placeholder({ title, tag }: { title: string; tag: string }) {
  return (
    <section className="relative min-h-[80svh] bg-cream section-y">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-kraft-100 bg-paper px-3 py-1 text-[11px] tracking-[0.28em] uppercase text-olive-600"
        >
          <Sparkles size={12}/> em florada · {tag}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 font-display text-forest-900 text-[clamp(2.2rem,5vw,3.6rem)]"
        >
          {title}
        </motion.h1>
        <p className="mt-4 text-ink-700 max-w-lg">
          Esta seção do jardim está sendo preparada com muito carinho. Volte já já ou converse com a Lu no WhatsApp para adiantar seu pedido.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-forest-900/20 bg-cream px-5 py-3 text-sm font-semibold text-forest-900 hover:bg-blush-50"
        >
          <ArrowLeft size={16}/> Voltar para a Home
        </Link>
      </div>
    </section>
  )
}
