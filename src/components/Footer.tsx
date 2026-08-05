import { Link } from "react-router-dom"
import { MapPin, Clock, Phone, Flower2 } from "lucide-react"

const Instagram = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="18" height="18" x="3" y="3" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)
import { SITE } from "../lib/site"

export default function Footer() {
  return (
    <footer className="relative bg-forest-900 text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-cream text-forest-900">
              <Flower2 size={18} strokeWidth={1.6} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg">Lu Flores</span>
              <span className="cursive text-xs text-cream/70 -mt-0.5">garden · café</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-cream/75 leading-relaxed">
            {SITE.slogan}
          </p>
        </div>

        <div>
          <h4 className="font-display text-cream text-sm tracking-wide uppercase mb-4">Explorar</h4>
          <ul className="space-y-2.5 text-sm text-cream/80">
            <li><Link to="/loja" className="hover:text-cream">Loja de flores e presentes</Link></li>
            <li><Link to="/cafe" className="hover:text-cream">Café no Jardim</Link></li>
            <li><Link to="/agenda" className="hover:text-cream">Agenda de eventos</Link></li>
            <li><Link to="/sobre" className="hover:text-cream">Sobre nós</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-cream text-sm tracking-wide uppercase mb-4">Visite</h4>
          <ul className="space-y-3 text-sm text-cream/85">
            <li className="flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-kraft-300"/><span>{SITE.address}</span></li>
            <li className="flex gap-2.5"><Clock size={16} className="mt-0.5 shrink-0 text-kraft-300"/><span>{SITE.hours}</span></li>
            <li className="flex gap-2.5"><Phone size={16} className="mt-0.5 shrink-0 text-kraft-300"/><a href={SITE.waLink()} target="_blank" rel="noreferrer" className="hover:text-cream">{SITE.whatsappNumber}</a></li>
            <li className="flex gap-2.5"><Instagram size={16} className="mt-0.5 shrink-0 text-kraft-300"/><a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-cream">@luflores.garden</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-cream text-sm tracking-wide uppercase mb-4">Onde estamos</h4>
          <div className="overflow-hidden rounded-2xl border border-cream/10 shadow-soft">
            <iframe
              title="Mapa Lu Flores Garden"
              src={SITE.mapEmbed}
              width="100%" height="160"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-cream/60 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Lu Flores Garden · Todos os direitos reservados</p>
          <p className="cursive text-cream/70">feito com carinho em Florianópolis</p>
        </div>
      </div>
    </footer>
  )
}
