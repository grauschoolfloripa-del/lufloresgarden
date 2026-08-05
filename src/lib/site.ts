export const SITE = {
  name: "Lu Flores Garden",
  slogan: "Pra cada ocasião, uma Lu Flores 🌿",
  address: "Rodovia João Gualberto Soares, 17183 — Barra da Lagoa / Rio Vermelho, Florianópolis · SC",
  addressShort: "Barra da Lagoa · Rio Vermelho",
  city: "Florianópolis · SC",
  hours: "Seg a Sáb · 09h às 18h",
  hoursShort: "Seg–Sáb · 09–18h",
  whatsappNumber: "+55 48 98864-7544",
  whatsappRaw: "5548988647544",
  waLink(text = "Olá! Vim pelo site e gostaria de mais informações."): string {
    return `https://wa.me/${this.whatsappRaw}?text=${encodeURIComponent(text)}`
  },
  instagram: "https://instagram.com/luflores.garden",
  mapEmbed:
    "https://www.google.com/maps?q=Rodovia+Jo%C3%A3o+Gualberto+Soares%2C+17183+-+Rio+Vermelho%2C+Florian%C3%B3polis+-+SC&output=embed",
} as const
