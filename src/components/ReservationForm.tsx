import { useState } from "react"
import { motion } from "framer-motion"
import { CalendarClock, Users, Send, CheckCircle2, PawPrint } from "lucide-react"
import { SITE } from "../lib/site"

const OCCASIONS = ["Sem ocasião especial", "Aniversário", "Chá de bebê", "Casamento no jardim", "Reunião de trabalho", "Almoço em família", "Brunch de domingo"]

export default function ReservationForm() {
  const [sent, setSent] = useState(false)
  const [state, setState] = useState({
    name: "",
    phone: "",
    date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    time: "10:00",
    people: 2,
    occasion: OCCASIONS[0],
    petFriendly: true,
    notes: "",
  })

  const bind = <K extends keyof typeof state>(k: K) => (v: (typeof state)[K]) => setState(s => ({ ...s, [k]: v }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production: POST to Supabase 'reservations' table.
    // For now we hand off to WhatsApp with the pre-filled message so nothing is lost.
    setSent(true)
  }

  const waMsg = [
    "Olá, Lu! Gostaria de reservar uma mesa no café.",
    "",
    `Nome: ${state.name}`,
    `Telefone: ${state.phone}`,
    `Data: ${new Date(state.date).toLocaleDateString("pt-BR")} às ${state.time}`,
    `Pessoas: ${state.people}`,
    `Ocasião: ${state.occasion}`,
    state.petFriendly ? "Vamos levar um pet 🐾" : "",
    state.notes ? `Observações: ${state.notes}` : "",
  ].filter(Boolean).join("\n")

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-kraft-100 bg-paper p-8 text-center shadow-soft"
      >
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-blush-50 text-forest-900">
          <CheckCircle2 size={22}/>
        </div>
        <h3 className="mt-4 font-display text-forest-900 text-2xl">Reserva enviada! 🌿</h3>
        <p className="mt-2 text-ink-700">Confirme rapidamente pelo WhatsApp — a Lu retorna em minutos.</p>
        <a
          href={SITE.waLink(waMsg)}
          target="_blank" rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-cream hover:bg-forest-700"
        >
          <Send size={16}/> Confirmar reserva no WhatsApp
        </a>
        <button
          onClick={() => setSent(false)}
          className="mt-3 block mx-auto text-xs text-ink-500 hover:text-forest-900"
        >Fazer outra reserva</button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-kraft-100 bg-paper p-6 sm:p-8 shadow-soft">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Seu nome">
          <input required value={state.name} onChange={e => bind("name")(e.target.value)} placeholder="Como devemos te chamar?"
            className="input" />
        </Field>
        <Field label="WhatsApp">
          <input required value={state.phone} onChange={e => bind("phone")(e.target.value)} placeholder="(48) 9…"
            className="input" inputMode="tel" />
        </Field>
        <Field label="Data">
          <input required type="date" value={state.date} min={new Date().toISOString().slice(0,10)}
            onChange={e => bind("date")(e.target.value)} className="input" />
        </Field>
        <Field label="Horário">
          <input required type="time" value={state.time} onChange={e => bind("time")(e.target.value)} className="input" min="09:00" max="18:00" step={900} />
        </Field>
        <Field label="Nº de pessoas">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-kraft-100 bg-cream px-2 py-1">
            <button type="button" onClick={() => bind("people")(Math.max(1, state.people - 1))} className="grid size-8 place-items-center rounded-full hover:bg-blush-50 text-forest-900">−</button>
            <span className="inline-flex min-w-[3rem] items-center justify-center gap-1 text-sm font-semibold text-forest-900"><Users size={14}/>{state.people}</span>
            <button type="button" onClick={() => bind("people")(state.people + 1)} className="grid size-8 place-items-center rounded-full hover:bg-blush-50 text-forest-900">+</button>
          </div>
        </Field>
        <Field label="Ocasião">
          <select value={state.occasion} onChange={e => bind("occasion")(e.target.value)} className="input">
            {OCCASIONS.map(o => <option key={o}>{o}</option>)}
          </select>
        </Field>
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-2xl border border-kraft-100 bg-cream p-4 text-sm text-forest-900">
        <input type="checkbox" checked={state.petFriendly} onChange={e => bind("petFriendly")(e.target.checked)} className="accent-forest-900 size-4"/>
        <PawPrint size={16}/>
        Vou levar um pet — mesa no jardim, por favor
      </label>

      <Field label="Observações" className="mt-5">
        <textarea rows={3} value={state.notes} onChange={e => bind("notes")(e.target.value.slice(0, 320))}
          placeholder="Restrições alimentares, decoração especial, aniversariante do dia…"
          className="input resize-none" />
      </Field>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-500 flex items-start gap-1.5">
          <CalendarClock size={14} className="mt-0.5"/> Reservas com &lt; 3h de antecedência confirmamos direto pelo WhatsApp.
        </p>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-700">
          <Send size={16}/> Enviar reserva
        </button>
      </div>

      <style>{`.input{width:100%;border-radius:1rem;border:1px solid var(--color-kraft-100);background:var(--color-cream);padding:0.75rem 1rem;font-size:0.95rem;color:var(--color-ink-900)}`}</style>
    </form>
  )
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-widest text-forest-900">{label}</span>
      {children}
    </label>
  )
}
