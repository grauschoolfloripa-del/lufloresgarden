export type ProductCategory = "buques" | "cestas" | "plantas" | "secos"

export type Product = {
  slug: string
  name: string
  category: ProductCategory
  price: number
  compareAt?: number
  short: string
  description: string
  images: string[]         // gradient placeholder strings when no photo
  gradient: string         // css gradient tokens for placeholder
  addons?: string[]        // slugs of related add-ons
  tags?: string[]
  featured?: boolean
}

export type Addon = { slug: string; name: string; price: number; icon: string }

export const ADDONS: Addon[] = [
  { slug: "chocolates", name: "Caixa de trufas artesanais", price: 34, icon: "🍫" },
  { slug: "vinho", name: "Vinho tinto português (750ml)", price: 89, icon: "🍷" },
  { slug: "cartao-premium", name: "Cartão premium ilustrado à mão", price: 12, icon: "✉️" },
  { slug: "balao", name: "Balão metalizado personalizado", price: 22, icon: "🎈" },
  { slug: "urso", name: "Urso de pelúcia (30cm)", price: 79, icon: "🧸" },
  { slug: "cha", name: "Lata de chá orgânico da casa", price: 46, icon: "🍵" },
]

export const CATEGORY_META: Record<ProductCategory, { label: string; blurb: string; }> = {
  buques: {
    label: "Buquês",
    blurb: "Flores frescas montadas à mão, com papel kraft e laço de cetim.",
  },
  cestas: {
    label: "Cestas",
    blurb: "Café da manhã, brunch e piqueniques prontos para surpreender.",
  },
  plantas: {
    label: "Plantas & Jardim",
    blurb: "Espécies selecionadas do garden — da suculenta ao paisagismo.",
  },
  secos: {
    label: "Arranjos Secos",
    blurb: "Composições duradouras em tons naturais e paletas contemporâneas.",
  },
}

export const PRODUCTS: Product[] = [
  {
    slug: "buque-primavera",
    name: "Buquê Primavera",
    category: "buques",
    price: 189,
    compareAt: 220,
    short: "Rosas suaves, lisianthus branco e eucalipto prata.",
    description: "Rosas suaves, lisianthus branco e eucalipto prata, envolvidos em papel kraft com laço de cetim. Um buquê romântico para dar sem motivo.",
    images: [],
    gradient: "from-blush-100 via-blush-50 to-cream",
    addons: ["chocolates", "cartao-premium", "vinho"],
    tags: ["romântico", "aniversário"],
    featured: true,
  },
  {
    slug: "buque-campo",
    name: "Buquê Campo",
    category: "buques",
    price: 165,
    short: "Margaridas, gerberas e verdes silvestres.",
    description: "Um buquê alegre e informal com margaridas, gerberas amarelas, aster e verdes silvestres colhidos frescos. Vibra dia ensolarado.",
    images: [],
    gradient: "from-[#f3ecd9] via-cream to-[#e7efe0]",
    addons: ["chocolates", "cartao-premium"],
    tags: ["alegre"],
  },
  {
    slug: "buque-monocromatico-branco",
    name: "Buquê Monocromático Branco",
    category: "buques",
    price: 245,
    short: "Rosas brancas, tulipas e frésias.",
    description: "Composição contemporânea em tons de branco: rosas garden, tulipas holandesas e frésias perfumadas. Ideal para pedidos, cerimônias e presentes elegantes.",
    images: [],
    gradient: "from-[#f6f4ef] via-cream to-[#efe6d6]",
    addons: ["cartao-premium", "vinho"],
    tags: ["elegante", "casamento"],
    featured: true,
  },
  {
    slug: "buque-tropical",
    name: "Buquê Tropical",
    category: "buques",
    price: 210,
    short: "Helicônia, folha de bananeira e strelitzia.",
    description: "Uma explosão de cor e textura tropical com helicônia, folha de bananeira, strelitzia e antúrio. Perfeito para ambientes generosos.",
    images: [],
    gradient: "from-[#f7d6c4] via-blush-50 to-cream",
    tags: ["cor", "impacto"],
  },
  {
    slug: "cesta-cafe-manha",
    name: "Cesta Café da Manhã Clássica",
    category: "cestas",
    price: 289,
    short: "Pães, geleias, frutas da estação e um buquê pequeno.",
    description: "Cesta em vime forrada com tecido natural, com pão brioche, croissant, geleia artesanal, frutas da estação, suco prensado a frio e um mini buquê fresco. Serve 2 pessoas.",
    images: [],
    gradient: "from-kraft-100 via-cream to-blush-50",
    addons: ["cha", "cartao-premium", "chocolates"],
    tags: ["surpresa"],
    featured: true,
  },
  {
    slug: "cesta-brunch",
    name: "Cesta Brunch de Domingo",
    category: "cestas",
    price: 349,
    short: "Quiche, salada verde, tábua de queijos e vinho.",
    description: "Nossa cesta mais completa: mini quiches variadas, tábua de queijos e frios, salada verde no pote, tortinha de frutas e uma garrafa de vinho tinto português.",
    images: [],
    gradient: "from-[#eddac0] via-cream to-[#e7efe0]",
    addons: ["vinho", "cartao-premium"],
    tags: ["brunch"],
  },
  {
    slug: "cesta-pais",
    name: "Cesta Especial para os Pais",
    category: "cestas",
    price: 259,
    short: "Focaccia, azeite, geleia e mini buquê.",
    description: "Focaccia artesanal, azeite premium, geleia de damasco, mel de laranjeira, queijos curados e um mini buquê de campo em pote de vidro reutilizável.",
    images: [],
    gradient: "from-[#efe6d6] via-cream to-blush-50",
    addons: ["vinho", "cha", "cartao-premium"],
    tags: ["comemoração"],
  },
  {
    slug: "monstera-adansonii",
    name: "Monstera Adansonii",
    category: "plantas",
    price: 129,
    short: "Vaso de cerâmica esmaltada, ideal para meia luz.",
    description: "Uma monstera adansonii de porte médio em vaso de cerâmica esmaltada bege. Fácil de cuidar, adora luz indireta e regas moderadas. Entregue com guia de cuidados.",
    images: [],
    gradient: "from-[#e2edd6] via-cream to-[#eddac0]",
    addons: ["cartao-premium"],
    tags: ["ambiente interno"],
    featured: true,
  },
  {
    slug: "suculenta-echeveria",
    name: "Trio de Suculentas Echeveria",
    category: "plantas",
    price: 89,
    short: "Três vasos de terracota, para janelas ensolaradas.",
    description: "Trio de echeverias em vasos de terracota pequenos. Perfeitas para escritório, cozinha ou janela ensolarada. Regas quinzenais.",
    images: [],
    gradient: "from-[#eff5e3] via-cream to-[#f0e2d1]",
    tags: ["fácil cuidado"],
  },
  {
    slug: "orquidea-branca",
    name: "Orquídea Phalaenopsis Branca",
    category: "plantas",
    price: 179,
    short: "Duas hastes, cachepot de palha.",
    description: "Orquídea Phalaenopsis branca de duas hastes plantada em substrato drenante e apresentada em cachepot de palha natural. Guia de rega incluso.",
    images: [],
    gradient: "from-[#f4f4ee] via-cream to-blush-50",
    tags: ["duradoura"],
  },
  {
    slug: "olivetum-medio",
    name: "Oliveira Médio Porte",
    category: "plantas",
    price: 489,
    short: "Muda de oliveira em vaso de barro artesanal.",
    description: "Oliveira de porte médio (~90cm) em vaso de barro artesanal. Ideal para varandas ensolaradas e composição paisagística mediterrânea.",
    images: [],
    gradient: "from-[#dfe5cf] via-cream to-[#efe6d6]",
    tags: ["paisagismo"],
  },
  {
    slug: "arranjo-seco-trigo",
    name: "Arranjo Seco Trigo & Lagurus",
    category: "secos",
    price: 149,
    short: "Trigo, lagurus e pampas em jarra de vidro âmbar.",
    description: "Arranjo seco em jarra de vidro âmbar com trigo, lagurus, pampas e ramagens em tons de creme e caramelo. Peça atemporal, dura anos.",
    images: [],
    gradient: "from-[#f2e5cd] via-cream to-[#efe6d6]",
    addons: ["cartao-premium"],
    tags: ["decor"],
    featured: true,
  },
  {
    slug: "arranjo-seco-pampas",
    name: "Bouquet Seco de Pampas",
    category: "secos",
    price: 189,
    short: "Pampas gigante em envolvimento kraft.",
    description: "Bouquet grande de pampas naturais em tom cru, envolvidos em papel kraft e cordão de sisal. Faz uma linda peça de canto.",
    images: [],
    gradient: "from-[#e8dcc4] via-cream to-blush-50",
    tags: ["decor"],
  },
  {
    slug: "coroa-eucalipto",
    name: "Coroa de Porta Eucalipto",
    category: "secos",
    price: 129,
    short: "Guirlanda seca de eucalipto e algodão.",
    description: "Guirlanda de aproximadamente 40cm em base circular, com eucalipto azul seco, algodão e frutinhas. Presente delicado ou peça de decoração.",
    images: [],
    gradient: "from-[#e0e8dd] via-cream to-[#f0e2d1]",
    tags: ["porta", "presente"],
  },
]

export function findProduct(slug: string) {
  return PRODUCTS.find(p => p.slug === slug)
}

export function findAddons(slugs: string[] = []) {
  return ADDONS.filter(a => slugs.includes(a.slug))
}
