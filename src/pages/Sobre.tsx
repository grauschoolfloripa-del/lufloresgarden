import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Clock, Send, Sparkles, Coffee, Sprout, HeartHandshake, PawPrint } from "lucide-react"
import { SITE } from "../lib/site"

const Instagram = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="18" height="18" x="3" y="3" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)

export default function Sobre() {
  return (
    <>
      <SobreHero />
      <ValuesStrip />
      <Timeline />
      <TeamCard />
      <ContactSection />
    </>
  )
}

function SobreHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => { videoRef.current?.play().catch(() => {}) }, [])
  return (
    <section className="relative overflow-hidden bg-cream pt-24">
      {/* Discrete video loop as background — muted, low-opacity, purely ambient */}
      <div className="absolute inset-0 opacity-[0.35]" aria-hidden="true">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/sobre-historia.mp4"
          autoPlay muted loop playsInline preload="auto" disablePictureInPicture
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/50 via-cream/40 to-cream" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-8 py-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-kraft-100 bg-paper/80 backdrop-blur px-3 py-1 text-[11px] tracking-[0.28em] uppercase text-olive-600"
        >
          <Sparkles size={12}/> nossa história
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-5 font-display text-forest-900 text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02]"
        >
          Um jardim que nasceu de uma <span className="cursive text-olive-600">paixão</span> antiga
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 mx-auto max-w-2xl text-lg text-ink-700"
        >
          A Lu Flores começou pequenininha — a Lu vendendo buquês montados na cozinha de casa para amigas. Hoje é floricultura, garden e café pet friendly na Rio Vermelho, mas ainda com o mesmo carinho artesanal e o cheiro bom de flor colhida na hora.
        </motion.p>
      </div>
    </section>
  )
}

function ValuesStrip() {
  const values = [
    { icon: <Sprout size={20}/>, title: "Flores da manhã",     copy: "Colhidas ou compradas fresquinhas no dia do envio." },
    { icon: <PawPrint size={20}/>, title: "Pet friendly",        copy: "Seu companheiro é sempre bem-vindo — inclusive no café." },
    { icon: <HeartHandshake size={20}/>, title: "Produtores locais", copy: "Ceramistas, cafeicultores e sitiantes de Floripa." },
    { icon: <Coffee size={20}/>, title: "Feito à mão",           copy: "Buquês, quiches, bolos — tudo feito no jardim, com carinho." },
  ]
  return (
    <section className="bg-cream section-y border-t border-kraft-100/60">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(v => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-kraft-100/60 bg-paper p-6 shadow-soft"
          >
            <span className="grid size-11 place-items-center rounded-2xl bg-blush-50 text-forest-900">{v.icon}</span>
            <h3 className="mt-4 font-display text-forest-900 text-lg">{v.title}</h3>
            <p className="mt-1.5 text-sm text-ink-700">{v.copy}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Timeline() {
  const items = [
    { year: "2019", title: "A cozinha virou floricultura", copy: "Lu começou vendendo buquês montados na cozinha de casa, para amigas e vizinhas do bairro." },
    { year: "2021", title: "O primeiro atelier", copy: "Alugamos um pequeno espaço na Barra da Lagoa e passamos a atender toda Florianópolis." },
    { year: "2023", title: "Nasceu o Garden", copy: "Compramos o terreno na Rodovia João Gualberto Soares e começamos o garden center com plantas selecionadas." },
    { year: "2025", title: "Café no Jardim", copy: "Abrimos nosso café pet friendly no meio do garden, com cardápio de bolos, quiches e brunches sazonais." },
  ]
  return (
    <section className="bg-blush-50 section-y">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <p className="cursive text-olive-600 text-center text-lg">nossa florada</p>
        <h2 className="text-center mt-2 font-display text-forest-900 text-[clamp(2rem,4vw,3rem)]">
          Como o jardim <span className="cursive text-olive-600">cresceu</span>
        </h2>

        <ol className="relative mt-14 grid gap-8 md:grid-cols-2 md:gap-14 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:h-full md:before:w-px md:before:-translate-x-1/2 md:before:bg-kraft-300/60">
          {items.map((it, i) => (
            <motion.li
              key={it.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.05 }}
              className={`relative rounded-3xl border border-kraft-100 bg-paper p-6 shadow-soft ${i % 2 === 0 ? "md:mr-10 md:text-right" : "md:col-start-2 md:ml-10"}`}
            >
              <div className={`absolute top-6 hidden size-3 rounded-full bg-forest-900 md:block ${i % 2 === 0 ? "-right-[calc(2.5rem+6px)]" : "-left-[calc(2.5rem+6px)]"}`} aria-hidden="true" />
              <p className="font-display text-3xl text-olive-600">{it.year}</p>
              <h3 className="mt-1 font-display text-xl text-forest-900">{it.title}</h3>
              <p className="mt-2 text-ink-700">{it.copy}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function TeamCard() {
  return (
    <section className="bg-cream section-y">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 grid gap-10 items-center md:grid-cols-[1fr_1.3fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-kraft-100/60 bg-gradient-to-br from-blush-100 via-cream to-[#e7efe0] shadow-soft">
          <div className="pointer-events-none absolute inset-0 kraft-texture opacity-[0.1]" aria-hidden="true"/>
          <svg viewBox="0 0 300 380" className="absolute inset-0 h-full w-full text-forest-900/70" fill="none" aria-hidden="true">
            {/* stylised portrait silhouette */}
            <circle cx="150" cy="150" r="60" stroke="currentColor" strokeWidth="1.4"/>
            <path d="M60 380 Q60 260 150 240 Q240 260 240 380" stroke="currentColor" strokeWidth="1.4"/>
            <path d="M92 128 Q100 100 118 92 Q136 84 150 92 Q164 84 182 92 Q200 100 208 128 Q212 148 200 160" stroke="currentColor" strokeWidth="1.4"/>
            <circle cx="80" cy="90" r="16" fill="currentColor" opacity="0.15"/>
            <circle cx="80" cy="90" r="16" stroke="currentColor" strokeWidth="1.2"/>
            <circle cx="220" cy="80" r="16" fill="currentColor" opacity="0.15"/>
            <circle cx="220" cy="80" r="16" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M63 105 Q73 88 92 92" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M237 95 Q225 78 208 88" stroke="currentColor" strokeWidth="1.2"/>
          </svg>
        </div>
        <div>
          <p className="cursive text-olive-600 text-lg">com carinho, sempre</p>
          <h2 className="mt-2 font-display text-forest-900 text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            Lu, florista <span className="cursive text-olive-600">& jardineira</span>
          </h2>
          <p className="mt-4 text-ink-700 text-lg leading-relaxed">
            "Cresci ajudando minha avó no jardim dela em Rio Vermelho. Cada canto do nosso espaço tem um pedaço daquela infância — no cheiro, no verde, no jeito calmo. Fico feliz que ele agora seja um lugar de encontro para gente que também ama flores, cafés lentos e domingos preguiçosos."
          </p>
          <p className="mt-3 text-ink-500 cursive">— Lu, fundadora</p>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [state, setState] = useState({ name: "", contact: "", message: "" })
  const waMsg = [
    "Olá, Lu! Enviando pelo site:",
    "",
    `Nome: ${state.name}`,
    `Contato: ${state.contact}`,
    "",
    state.message,
  ].join("\n")

  return (
    <section className="bg-blush-50 section-y">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 grid gap-10 md:grid-cols-2">
        {/* Info + map */}
        <div>
          <p className="cursive text-olive-600 text-lg">venha nos visitar</p>
          <h2 className="mt-2 font-display text-forest-900 text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            Nosso jardim fica na <span className="cursive text-olive-600">Rio Vermelho</span>
          </h2>

          <ul className="mt-6 space-y-3 text-ink-700">
            <li className="flex items-start gap-3"><MapPin size={18} className="mt-1 text-olive-600 shrink-0"/><span>{SITE.address}</span></li>
            <li className="flex items-start gap-3"><Clock size={18} className="mt-1 text-olive-600 shrink-0"/><span>{SITE.hours}</span></li>
            <li className="flex items-start gap-3">
              <span className="mt-1 grid size-5 place-items-center text-olive-600 shrink-0">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11 11 0 0 0 3.6 17l-1.6 5 5.1-1.6a11 11 0 0 0 13.4-16.9Zm-8.4 16.9a9 9 0 0 1-4.6-1.2l-.3-.2-3 .9.9-3-.2-.3a9 9 0 1 1 7.2 3.8Zm5-6.7c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1a7.4 7.4 0 0 1-3.7-3.2c-.3-.5 0-.5.4-.9l.3-.4c.1-.1.1-.3 0-.4a12.3 12.3 0 0 1-.9-2.1c-.2-.4-.5-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.3s1 2.7 1.1 2.9c.1.2 2 3.1 4.8 4.3 2.7 1.2 2.7.8 3.2.8s1.6-.7 1.9-1.3c.2-.7.2-1.2.1-1.3 0-.1-.2-.2-.5-.3Z"/></svg>
              </span>
              <a href={SITE.waLink()} className="hover:text-forest-900">{SITE.whatsappNumber}</a>
            </li>
            <li className="flex items-start gap-3"><Instagram size={18} className="mt-1 text-olive-600 shrink-0"/><a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-forest-900">@luflores.garden</a></li>
          </ul>

          <div className="mt-8 overflow-hidden rounded-3xl border border-kraft-100 shadow-soft">
            <iframe
              title="Mapa Lu Flores Garden"
              src={SITE.mapEmbed}
              width="100%" height="320" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              className="block" />
          </div>
        </div>

        {/* Contact form */}
        <div>
          <p className="cursive text-olive-600 text-lg">fale com a lu</p>
          <h2 className="mt-2 font-display text-forest-900 text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            Envie sua <span className="cursive text-olive-600">mensagem</span>
          </h2>
          <p className="mt-4 text-ink-700">Também respondemos direto pelo WhatsApp. Costumamos retornar em algumas horas, durante o horário do garden.</p>

          <form
            onSubmit={e => { e.preventDefault(); window.open(SITE.waLink(waMsg), "_blank") }}
            className="mt-6 rounded-3xl border border-kraft-100 bg-paper p-6 shadow-soft"
          >
            <label className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-forest-900">Seu nome</span>
              <input required value={state.name} onChange={e => setState(s => ({ ...s, name: e.target.value }))} className="rounded-2xl border border-kraft-100 bg-cream px-4 py-3 text-sm"/>
            </label>
            <label className="mt-4 flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-forest-900">E-mail ou WhatsApp</span>
              <input required value={state.contact} onChange={e => setState(s => ({ ...s, contact: e.target.value }))} className="rounded-2xl border border-kraft-100 bg-cream px-4 py-3 text-sm"/>
            </label>
            <label className="mt-4 flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-forest-900">Mensagem</span>
              <textarea required rows={5} value={state.message} onChange={e => setState(s => ({ ...s, message: e.target.value }))} className="resize-none rounded-2xl border border-kraft-100 bg-cream px-4 py-3 text-sm" placeholder="Buquê especial, casamento no jardim, encomenda para empresa, feedback…"/>
            </label>
            <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-3.5 text-sm font-semibold text-cream hover:bg-forest-700 transition-colors">
              <Send size={16}/> Enviar pelo WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
