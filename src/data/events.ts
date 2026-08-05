export type EventItem = {
  slug: string
  title: string
  date: string          // ISO
  endDate?: string
  timeLabel: string
  category: "feira" | "workshop" | "sazonal" | "musica"
  location: string
  description: string
  image?: string
  free?: boolean
  price?: string
}

const iso = (d: string) => new Date(d).toISOString()

export const EVENTS: EventItem[] = [
  {
    slug: "feira-primavera-2026",
    title: "Feira de Primavera no Jardim",
    date: iso("2026-08-16T09:00"),
    endDate: iso("2026-08-16T17:00"),
    timeLabel: "Sáb · 9h às 17h",
    category: "feira",
    location: "Jardim da Lu Flores",
    description: "Produtores locais, mudas raras, ceramistas e food trucks do bairro. Entrada gratuita, pet friendly.",
    free: true,
  },
  {
    slug: "workshop-buque-mao",
    title: "Workshop: Buquê à Mão Livre",
    date: iso("2026-08-24T15:00"),
    endDate: iso("2026-08-24T18:00"),
    timeLabel: "Dom · 15h às 18h",
    category: "workshop",
    location: "Ateliê do Café",
    description: "3 horas montando seu próprio buquê com nossa florista Lu. Inclui flores, papel kraft e um café especial.",
    price: "R$ 220",
  },
  {
    slug: "musica-por-do-sol",
    title: "Música ao Pôr do Sol",
    date: iso("2026-09-06T17:30"),
    endDate: iso("2026-09-06T20:00"),
    timeLabel: "Sáb · 17h30 às 20h",
    category: "musica",
    location: "Deck do Jardim",
    description: "Trio de bossa nova acústica ao fim da tarde. Menu especial de tapas e drinks da casa.",
    free: true,
  },
  {
    slug: "workshop-terrarios",
    title: "Workshop de Terrários",
    date: iso("2026-09-14T10:00"),
    endDate: iso("2026-09-14T12:30"),
    timeLabel: "Dom · 10h às 12h30",
    category: "workshop",
    location: "Ateliê do Café",
    description: "Aprenda a montar terrários auto-sustentáveis com plantas nativas da Mata Atlântica.",
    price: "R$ 180",
  },
  {
    slug: "dia-das-maes",
    title: "Semana das Mães",
    date: iso("2026-10-01T09:00"),
    endDate: iso("2026-10-08T18:00"),
    timeLabel: "1 a 8 de outubro",
    category: "sazonal",
    location: "Loja e jardim",
    description: "Buquês limitados, brunch temático no café e entrega expressa em toda Florianópolis.",
    free: true,
  },
]
