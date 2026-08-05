import { useEffect, useMemo, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Coffee, LeafyGreen, PawPrint, MapPin, Clock, ArrowDown } from "lucide-react"
import { MENU, MENU_CATEGORIES, brl } from "../data/menu"
import ReservationForm from "../components/ReservationForm"
import { SITE } from "../lib/site"
import { cn } from "../lib/cn"

export default function Cafe() {
  const [activeCat, setActiveCat] = useState<(typeof MENU_CATEGORIES)[number]["slug"] | "todos">("todos")

  const list = useMemo(
    () => activeCat === "todos" ? MENU : MENU.filter(m => m.category === activeCat),
    [activeCat],
  )

  return (
    <>
      <CafeHero />

      <section id="cardapio" className="bg-cream section-y scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-olive-600">
                <span className="h-px w-8 bg-olive-600/70" /> Cardápio digital
              </p>
              <h2 className="mt-3 font-display text-forest-900 text-[clamp(2rem,4.5vw,3.4rem)] max-w-2xl leading-[1.05]">
                Cafés especiais, bolos de fornada e um <span className="cursive text-olive-600">brunch</span> encantador
              </h2>
            </div>
            <p className="text-sm text-ink-500 max-w-xs md:text-right">
              Cardápio muda com a estação. Peça ao seu garçom o especial do dia — o bolo sai fresquinho perto do meio-dia.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            <FilterChip label="Todos" active={activeCat === "todos"} onClick={() => setActiveCat("todos")} />
            {MENU_CATEGORIES.map(c => (
              <FilterChip key={c.slug} label={c.label} active={activeCat === c.slug} onClick={() => setActiveCat(c.slug)} />
            ))}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((m, i) => (
              <motion.article
                key={m.slug}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.03 }}
                className="group flex overflow-hidden rounded-3xl border border-kraft-100/60 bg-paper shadow-soft card-lift"
              >
                <div className={`relative flex w-28 sm:w-36 shrink-0 items-center justify-center bg-gradient-to-br ${m.gradient}`}>
                  <div className="pointer-events-none absolute inset-0 kraft-texture opacity-[0.08]" />
                  <span className="relative text-4xl sm:text-5xl">{m.emoji}</span>
                  {m.featured && (
                    <span className="absolute left-2 top-2 rounded-full bg-forest-900 px-2 py-0.5 text-[10px] font-semibold text-cream">Favorito</span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="font-display text-lg text-forest-900 leading-tight">{m.name}</h3>
                    <p className="mt-1 text-sm text-ink-700 line-clamp-2">{m.short}</p>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="font-display text-forest-900 text-lg">{brl(m.price)}</span>
                    <span className="cursive text-xs text-ink-500">
                      {MENU_CATEGORIES.find(c => c.slug === m.category)?.label}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ReservationSection />
      <VisitCta />
    </>
  )
}

function CafeHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => { videoRef.current?.play().catch(() => {}) }, [])
  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-cream">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/scroll-cafe-composicao.mp4"
        preload="auto" autoPlay muted loop playsInline disablePictureInPicture
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/20 via-cream/0 to-cream/85" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-start justify-end px-6 pb-20 sm:px-10 sm:pb-28 md:justify-center md:pb-0">
        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="cursive text-lg text-forest-900/85 flex items-center gap-2"
        >
          <span className="inline-block h-px w-8 bg-olive-600/60" />
          Café no jardim · pet friendly · à luz natural
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-4 font-display text-forest-900 text-[clamp(2.6rem,7vw,5.4rem)] leading-[1.02] max-w-3xl"
        >
          Um café que <span className="cursive text-olive-600">respira</span> entre plantas
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-5 max-w-xl text-ink-700 text-lg"
        >
          Cafés especiais coados na hora, bolos de fornada, brunches e chás no meio do nosso garden. Traga sua cachorrinha, seu livro, seu domingo lento.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <a href="#reservar" className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-cream text-[15px] font-semibold shadow-[0_10px_30px_-12px_rgba(46,74,59,0.55)] hover:bg-forest-700 transition-all">
            <Coffee size={17}/> Reservar mesa no jardim
          </a>
          <a href="#cardapio" className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/20 bg-cream/80 backdrop-blur px-6 py-3.5 text-forest-900 text-[15px] font-semibold hover:bg-cream transition-all">
            Ver o cardápio <ArrowDown size={17}/>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-all",
        active ? "bg-forest-900 text-cream shadow-soft" : "border border-kraft-100 bg-paper text-ink-700 hover:bg-blush-50",
      )}
    >
      {label}
    </button>
  )
}

function ReservationSection() {
  return (
    <section id="reservar" className="relative overflow-hidden bg-gradient-to-b from-cream to-blush-50 section-y">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-olive-600">
            <span className="h-px w-8 bg-olive-600/70" /> Reservas & celebrações
          </p>
          <h2 className="mt-3 font-display text-forest-900 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05]">
            Reserve sua mesa entre <span className="cursive text-olive-600">plantas e luz</span> natural
          </h2>
          <p className="mt-5 text-ink-700 text-lg max-w-lg">
            Fazemos brunch aos sábados, chás de bebê, aniversários, encontros de trabalho e casamentos íntimos no jardim. Também organizamos menus personalizados sob encomenda.
          </p>

          <ul className="mt-8 space-y-3 text-ink-700">
            <li className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blush-100 text-forest-900"><PawPrint size={16}/></span>
              <span><b className="font-semibold text-forest-900">Pet friendly</b> — mesas no jardim reservadas para você e seu companheiro.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blush-100 text-forest-900"><LeafyGreen size={16}/></span>
              <span><b className="font-semibold text-forest-900">Menu sazonal</b> — ingredientes colhidos no jardim e produtores locais.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blush-100 text-forest-900"><Clock size={16}/></span>
              <span><b className="font-semibold text-forest-900">Confirmação em minutos</b> — a Lu responde direto no seu WhatsApp.</span>
            </li>
          </ul>

          <div className="mt-8 rounded-3xl border border-kraft-100 bg-paper p-5 shadow-soft">
            <p className="cursive text-olive-600 text-sm">horários</p>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-forest-900">
              <span className="font-display text-2xl">09h – 18h</span>
              <span className="text-sm text-ink-700">segunda a sábado · fechado aos domingos e feriados</span>
            </div>
          </div>
        </div>

        <div>
          <ReservationForm />
        </div>
      </div>
    </section>
  )
}

function VisitCta() {
  return (
    <section className="bg-forest-900 text-cream section-y">
      <div className="mx-auto max-w-4xl px-6 sm:px-8 text-center">
        <p className="cursive text-kraft-300 text-lg">Nos encontre por aqui</p>
        <h2 className="mt-2 font-display text-cream text-[clamp(2rem,4vw,3rem)]">
          {SITE.addressShort} · Florianópolis
        </h2>
        <p className="mt-4 text-cream/85 max-w-xl mx-auto">
          {SITE.address}. A 10 minutos da Lagoa da Conceição, com estacionamento próprio no jardim.
        </p>
        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3">
          <a href={SITE.mapEmbed.replace("&output=embed", "")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cream text-forest-900 px-5 py-3 text-sm font-semibold hover:bg-blush-50">
            <MapPin size={16}/> Traçar rota no Google Maps
          </a>
          <a href={SITE.waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-5 py-3 text-sm font-semibold text-cream hover:bg-cream/10">
            Fale conosco no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
