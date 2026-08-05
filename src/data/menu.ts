export type MenuItem = {
  slug: string
  name: string
  short: string
  price: number
  category: "cafes" | "chas" | "bolos" | "salgados" | "brunch"
  tags?: string[]
  gradient: string
  emoji: string
  featured?: boolean
}

export const MENU_CATEGORIES = [
  { slug: "cafes",    label: "Cafés especiais",    blurb: "Grãos de pequenos produtores, extraídos na hora." },
  { slug: "chas",     label: "Chás da casa",       blurb: "Infusões orgânicas em bules de porcelana." },
  { slug: "bolos",    label: "Bolos & doces",      blurb: "De fornada, sempre saindo do forno perto do meio-dia." },
  { slug: "salgados", label: "Quiches & tortas",   blurb: "Massas artesanais, recheios do dia." },
  { slug: "brunch",   label: "Brunch de sábado",   blurb: "Nossa mesa especial das 10h às 14h." },
] as const

export const MENU: MenuItem[] = [
  { slug: "coado-especial", name: "Café coado do dia", short: "Grãos rotativos, extraído em Hario V60.", price: 14, category: "cafes", gradient: "from-[#efe6d6] to-cream", emoji: "☕", featured: true },
  { slug: "espresso", name: "Espresso duplo", short: "Blend próprio 80/20 arábica, notas de chocolate.", price: 12, category: "cafes", gradient: "from-[#eddac0] to-cream", emoji: "☕" },
  { slug: "flat-white", name: "Flat white", short: "Espresso duplo + leite vaporizado sedoso.", price: 16, category: "cafes", gradient: "from-blush-50 to-cream", emoji: "☕" },
  { slug: "capuccino-jardim", name: "Cappuccino do Jardim", short: "Com toque de baunilha e canela em pau.", price: 18, category: "cafes", gradient: "from-[#f0e2d1] to-cream", emoji: "☕" },
  { slug: "matcha-latte", name: "Matcha Latte", short: "Matcha cerimonial + leite (ou vegetal).", price: 22, category: "cafes", gradient: "from-[#e7efe0] to-cream", emoji: "🍵", featured: true },

  { slug: "cha-cheiro-jardim", name: "Chá 'Cheiro do Jardim'", short: "Camomila, capim-limão e lavanda.", price: 14, category: "chas", gradient: "from-[#f4e9d2] to-cream", emoji: "🍵" },
  { slug: "cha-preto-baunilha", name: "Chá preto & baunilha", short: "Assam com fava real de baunilha.", price: 16, category: "chas", gradient: "from-[#e9d8b9] to-cream", emoji: "🍵" },
  { slug: "cha-verde-menta", name: "Verde marroquino", short: "Chá verde com menta fresca do jardim.", price: 14, category: "chas", gradient: "from-[#e2edd6] to-cream", emoji: "🍵" },

  { slug: "bolo-fuba", name: "Bolo de fubá cremoso", short: "Casca crocante, miolo úmido — clássico da casa.", price: 18, category: "bolos", gradient: "from-[#efe6d6] to-cream", emoji: "🍰", featured: true },
  { slug: "bolo-limao", name: "Bolo de limão siciliano", short: "Cobertura de glacê e raspas frescas.", price: 20, category: "bolos", gradient: "from-[#f6f2d8] to-cream", emoji: "🍋" },
  { slug: "cheesecake-frutas", name: "Cheesecake de frutas vermelhas", short: "Base de castanha e calda da estação.", price: 24, category: "bolos", gradient: "from-blush-100 to-cream", emoji: "🍰" },
  { slug: "cookie-chocolate", name: "Cookie de chocolate meio amargo", short: "Casca crocante, centro melado.", price: 12, category: "bolos", gradient: "from-[#efdcc4] to-cream", emoji: "🍪" },

  { slug: "quiche-alho-poro", name: "Quiche de alho-poró & queijo", short: "Massa amanteigada, servida morna.", price: 26, category: "salgados", gradient: "from-[#f0e0c1] to-cream", emoji: "🥧" },
  { slug: "quiche-cogumelos", name: "Quiche de cogumelos", short: "Portobello, paris e cebola caramelizada.", price: 28, category: "salgados", gradient: "from-[#e6dcc4] to-cream", emoji: "🍄" },
  { slug: "torta-tomate", name: "Torta rústica de tomate & burrata", short: "Sazonal — feita com tomates do jardim.", price: 32, category: "salgados", gradient: "from-[#f4d5c2] to-cream", emoji: "🍅", featured: true },

  { slug: "brunch-lu", name: "Brunch da Lu", short: "Ovos mexidos, focaccia, frutas, granola caseira, iogurte, suco e café à vontade.", price: 89, category: "brunch", gradient: "from-blush-50 to-cream", emoji: "🥐", featured: true },
  { slug: "brunch-doce", name: "Brunch doce", short: "Waffle, panquecas, frutas, iogurte e cafés especiais.", price: 79, category: "brunch", gradient: "from-[#f4e3e5] to-cream", emoji: "🥞" },
  { slug: "brunch-vegetal", name: "Brunch vegetal", short: "Toasts de abacate, cogumelos ao missô, chia bowl e sucos.", price: 82, category: "brunch", gradient: "from-[#e7efe0] to-cream", emoji: "🥑" },
]

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
