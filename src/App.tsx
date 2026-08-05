import { Route, Routes, useLocation } from "react-router-dom"
import { useEffect } from "react"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import WhatsAppFab from "./components/WhatsAppFab"
import CartDrawer from "./components/CartDrawer"
import { CartProvider } from "./lib/cart"
import Home from "./pages/Home"
import Loja from "./pages/Loja"
import Produto from "./pages/Produto"
import Cafe from "./pages/Cafe"
import Agenda from "./pages/Agenda"
import Sobre from "./pages/Sobre"
import Placeholder from "./pages/Placeholder"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }) }, [pathname])
  return null
}

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-cream text-ink-900">
        <ScrollToTop />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/loja" element={<Loja />} />
            <Route path="/loja/produto/:slug" element={<Produto />} />
            <Route path="/loja/:cat" element={<Loja />} />
            <Route path="/cafe" element={<Cafe />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="*" element={<Placeholder title="Página não encontrada" tag="404" />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFab />
        <CartDrawer />
      </div>
    </CartProvider>
  )
}
