import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { CalendarDays, MapPin, ArrowUpRight } from "lucide-react"
import { EVENTS } from "../data/events"
import { SectionEyebrow } from "./BentoCategories"

const CATEGORY_LABEL: Record<string, string> = {
  feira: "Feira",
  workshop: "Workshop",
  sazonal: "Sazonal",
  musica: "Música",
}

export default function EventsPreview() {
  const upcoming = EVENTS.slice(0, 3)
  return (
    <section className="relative section-y bg-cream">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow>Próximos no Jardim</SectionEyebrow>
            <h2 className="mt-3 font-display text-forest-900 text-[clamp(2rem,4vw,3rem)] max-w-xl">
              Feiras, workshops e <span className="cursive text-olive-600">comemorações</span> por aqui
            </h2>
          </div>
          <Link to="/agenda" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-olive-600">
            Ver agenda completa <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {upcoming.map((e, i) => {
            const d = new Date(e.date)
            const day = d.toLocaleDateString("pt-BR", { day: "2-digit" })
            const month = d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "")
            return (
              <motion.article
                key={e.slug}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-kraft-100/60 bg-paper p-6 shadow-soft card-lift"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest-900">
                    <CalendarDays size={12}/>{CATEGORY_LABEL[e.category]}
                  </span>
                  <div className="flex flex-col items-end leading-tight">
                    <span className="font-display text-3xl text-forest-900">{day}</span>
                    <span className="text-xs uppercase tracking-widest text-olive-600">{month}</span>
                  </div>
                </div>
                <h3 className="mt-6 font-display text-2xl text-forest-900">{e.title}</h3>
                <p className="mt-2 text-sm text-ink-700 line-clamp-3">{e.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-ink-500">
                  <span>{e.timeLabel}</span>
                  <span className="inline-flex items-center gap-1"><MapPin size={12}/>{e.location}</span>
                  {e.free ? <span className="rounded-full bg-[#e7efe0] px-2 py-0.5 text-olive-600 font-semibold">Gratuito</span> : <span className="font-semibold text-forest-900">{e.price}</span>}
                </div>
                <Link
                  to="/agenda"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-forest-900 hover:text-olive-600"
                >
                  Ver detalhes <ArrowUpRight size={14} />
                </Link>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
