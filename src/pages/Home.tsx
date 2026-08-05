import Hero from "../components/Hero"
import VideoSection from "../components/VideoSection"
import BentoCategories from "../components/BentoCategories"
import Testimonials from "../components/Testimonials"
import EventsPreview from "../components/EventsPreview"

export default function Home() {
  return (
    <>
      {/* 1 · Hero — flowers growing (autoplay loop) */}
      <Hero />

      {/* 2 · Bouquet assembling (autoplay loop) */}
      <VideoSection
        src="/videos/scroll-buque-montagem.mp4"
        eyebrow="da nossa bancada até sua porta"
        title={<>Um buquê <span className="cursive text-olive-600">se montando</span>, feito à mão</>}
        copy={<>Cada peça é composta pela Lu, com flores frescas escolhidas na manhã do envio. Papel kraft, laço de cetim e um cartão escrito à mão — porque toda flor merece chegar bonita.</>}
        ctaLabel="Escolher meu buquê"
        ctaTo="/loja/buques"
        align="left"
      />

      {/* 3 · Café flat-lay (autoplay loop) */}
      <VideoSection
        src="/videos/scroll-cafe-composicao.mp4"
        eyebrow="café, bolo e um pedaço de jardim"
        title={<>O nosso <span className="cursive text-olive-600">café</span> entre plantas e luz natural</>}
        copy={<>Cafés especiais, bolos de fornada, quiches e brunch aos sábados — sempre com mesa pet friendly no jardim. Reserve seu horário para brunches, comemorações e chás da tarde no verde.</>}
        ctaLabel="Reservar uma mesa"
        ctaTo="/cafe"
        align="right"
      />

      {/* Demais seções */}
      <BentoCategories />
      <Testimonials />
      <EventsPreview />
    </>
  )
}
