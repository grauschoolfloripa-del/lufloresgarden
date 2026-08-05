import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CalendarDays, MapPin, Bell, Sparkles, ChevronDown, Music, Sprout, Gift, Flower } from "lucide-react"
import { EVENTS, type EventItem } from "../data/events"
import { SITE } from "../lib/site"
import { cn } from "../lib/cn"

const CAT_META: Record<EventItem["category"], { label: string; icon: React.ReactNode; bg: string; fg: string }> = {
  feira:    { label: "Feira",     icon: <Sprout size={14}/>,  bg: "bg-[#e7efe0]", fg: "text-olive-600" },
  workshop: { label: "Workshop",  icon: <Gift size={14}/>,    bg: "bg-blush-100", fg: "text-forest-900" },
  sazonal:  { label: "Sazonal",   icon: <Flower size={14}/>,  bg: "bg-[#f4e3e5]", fg: "text-forest-900" },
  musica:   { label: "Música",    icon: <Music size={14}/>,   bg: "bg-[#efe6d6]", fg: "text-wood-700" },
}

const FILTERS = ["Todos", "Feira", "Workshop", "Sazonal", "Música"] as const

export default function Agenda() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Todos")

  // Group by month
  const grouped = useMemo(() => {
    const events = filter === "Todos" ? EVENTS : EVENTS.filter(e => CAT_META[e.category].label === filter)
    const map = new Map<string, EventItem[]>()
    for (const e of events) {
      const d = new Date(e.date)
      const key = d.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(e)
    }
    return Array.from(map.entries())
  }, [filter])

  return (
    <>
      <AgendaHero />

      <section className="bg-cream section-y">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  filter === f
                    ? "bg-forest-900 text-cream shadow-soft"
                    : "border border-kraft-100 bg-paper text-ink-700 hover:bg-blush-50",
                )}
              >{f}</button>
            ))}
          </div>

          <div className="mt-10 space-y-14">
            {grouped.length === 0 && (
              <div className="rounded-3xl border border-dashed border-kraft-300 bg-paper p-10 text-center">
                <p className="cursive text-olive-600">nenhum evento nesta categoria</p>
                <p className="mt-2 font-display text-forest-900 text-xl">Volte logo — a agenda floresce toda semana.</p>
              </div>
            )}
            {grouped.map(([month, list]) => (
              <div key={month}>
                <h2 className="font-display text-forest-900 text-xl border-b border-kraft-100 pb-3 mb-6 flex items-center gap-2 capitalize">
                  <CalendarDays size={16} className="text-olive-600"/>{month}
                </h2>
                <ul className="space-y-4">
                  {list.map((e, i) => <EventCard key={e.slug} event={e} index={i}/>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterCta />
    </>
  )
}

function AgendaHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush-50 to-cream pt-32 pb-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-kraft-100 bg-paper px-3 py-1 text-[11px] tracking-[0.28em] uppercase text-olive-600"
        >
          <Sparkles size={12}/> agenda do jardim
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-5 font-display text-forest-900 text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.02] max-w-3xl mx-auto"
        >
          Todo mês tem algo <span className="cursive text-olive-600">florescendo</span> por aqui
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 mx-auto max-w-xl text-lg text-ink-700"
        >
          Feiras de produtores, workshops de florista, encontros musicais e comemorações sazonais no nosso jardim.
        </motion.p>
      </div>
    </section>
  )
}

function EventCard({ event, index }: { event: EventItem; index: number }) {
  const [open, setOpen] = useState(false)
  const d = new Date(event.date)
  const meta = CAT_META[event.category]
  const day = d.toLocaleDateString("pt-BR", { day: "2-digit" })
  const month = d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "")

  const waMsg = `Olá, Lu! Quero ser avisada(o) sobre o evento "${event.title}" (${event.timeLabel}).`

  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="overflow-hidden rounded-3xl border border-kraft-100/60 bg-paper shadow-soft"
    >
      <button
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 p-5 text-left hover:bg-blush-50/40 transition-colors"
      >
        <div className="grid size-16 place-items-center rounded-2xl bg-cream border border-kraft-100 text-forest-900">
          <span className="font-display text-2xl leading-none">{day}</span>
          <span className="text-[10px] uppercase tracking-widest text-olive-600 -mt-1">{month}</span>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider", meta.bg, meta.fg)}>
              {meta.icon} {meta.label}
            </span>
            {event.free ? (
              <span className="rounded-full bg-[#e7efe0] px-2 py-0.5 text-[11px] font-semibold text-olive-600 uppercase tracking-wider">Gratuito</span>
            ) : (
              <span className="rounded-full bg-forest-900/5 px-2 py-0.5 text-[11px] font-semibold text-forest-900 uppercase tracking-wider">{event.price}</span>
            )}
          </div>
          <h3 className="mt-2 font-display text-xl text-forest-900 leading-tight">{event.title}</h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
            <span>{event.timeLabel}</span>
            <span className="inline-flex items-center gap-1"><MapPin size={12}/>{event.location}</span>
          </p>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          className="grid size-9 place-items-center rounded-full border border-kraft-100 text-forest-900"
          aria-hidden="true"
        >
          <ChevronDown size={16}/>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-kraft-100"
          >
            <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto]">
              <div>
                <p className="text-ink-700 leading-relaxed">{event.description}</p>
                <dl className="mt-4 grid gap-2 text-sm text-ink-500 sm:grid-cols-2">
                  <div><dt className="uppercase tracking-widest text-[10px]">Quando</dt><dd className="text-forest-900">{event.timeLabel}</dd></div>
                  <div><dt className="uppercase tracking-widest text-[10px]">Onde</dt><dd className="text-forest-900">{event.location}</dd></div>
                </dl>
              </div>
              <div className="flex flex-col gap-3 sm:min-w-[220px]">
                <a
                  href={SITE.waLink(waMsg)}
                  target="_blank" rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-cream hover:bg-forest-700"
                >
                  <Bell size={16}/> Avisar no WhatsApp
                </a>
                <button
                  onClick={() => downloadIcs(event)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/20 bg-cream px-5 py-3 text-sm font-semibold text-forest-900 hover:bg-blush-50"
                >
                  <CalendarDays size={16}/> Adicionar à agenda
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

function NewsletterCta() {
  return (
    <section className="bg-blush-50 section-y">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 text-center">
        <p className="cursive text-olive-600 text-lg">receba a agenda antes de todo mundo</p>
        <h2 className="mt-2 font-display text-forest-900 text-[clamp(1.8rem,3.5vw,2.6rem)] leading-tight">
          Toda semana avisamos você no WhatsApp
        </h2>
        <p className="mt-3 text-ink-700">Sem spam. Só flores, workshops e brunches especiais.</p>
        <a
          href={SITE.waLink("Oi, Lu! Quero receber a agenda semanal por WhatsApp 🌿")}
          target="_blank" rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-sm font-semibold text-cream hover:bg-forest-700"
        >
          <Bell size={16}/> Quero receber a agenda
        </a>
      </div>
    </section>
  )
}

function downloadIcs(e: EventItem) {
  const fmt = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "")
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lu Flores Garden//Agenda//PT-BR",
    "BEGIN:VEVENT",
    `UID:${e.slug}@luflores.garden`,
    `DTSTAMP:${fmt(new Date().toISOString())}`,
    `DTSTART:${fmt(e.date)}`,
    e.endDate ? `DTEND:${fmt(e.endDate)}` : "",
    `SUMMARY:${e.title}`,
    `DESCRIPTION:${e.description.replace(/\n/g, " ")}`,
    `LOCATION:${e.location} — Lu Flores Garden, Florianópolis`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean).join("\r\n")
  const blob = new Blob([ics], { type: "text/calendar" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `${e.slug}.ics`
  a.click()
  URL.revokeObjectURL(url)
}
