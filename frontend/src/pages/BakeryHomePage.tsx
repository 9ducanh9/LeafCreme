// Bakery Homepage - combines all sections
import { useEffect, useRef, type ReactNode } from 'react'
import HeroBanner from '../components/bakery/HeroBanner'
import ChristmasSpecials from '../components/bakery/ChristmasSpecials'
import BestSellers from '../components/bakery/BestSellers'
import GiftBoxShowcase from '../components/bakery/GiftBoxShowcase'
import ProductCategories from '../components/bakery/ProductCategories'
import IntroMessage from '../components/bakery/IntroMessage'
import Button from '../components/ui/Button'
import { useLeafieContext } from '../contexts/LeafieContext'

function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    element.classList.add('christmas-reveal-pending')
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        element.classList.remove('christmas-reveal-pending')
        element.classList.add('christmas-reveal-visible')
        observer.disconnect()
      }
    }, { threshold: 0, rootMargin: '0px 0px -24px 0px' })
    observer.observe(element)
    return () => {
      observer.disconnect()
      element.classList.remove('christmas-reveal-pending', 'christmas-reveal-visible')
    }
  }, [])
  return <div ref={ref} className="christmas-reveal">{children}</div>
}

export default function BakeryHomePage() {
  const { openChat } = useLeafieContext()
  return (
    <>
      <HeroBanner />
      <Reveal><ChristmasSpecials /></Reveal>
      <Reveal><BestSellers /></Reveal>
      <Reveal><GiftBoxShowcase /></Reveal>
      <Reveal>
      <section className="christmas-leafie-band py-8 sm:py-10">
        <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div><h2 className="text-2xl">Chọn bánh Giáng sinh cùng Leafie nhé?</h2><p className="mt-2 text-sm text-fg-muted">Một người bạn nhỏ cho những buổi sum vầy ngọt ngào cuối năm.</p></div>
          <Button variant="outline" onClick={openChat}>Hỏi Leafie</Button>
        </div>
      </section>
      </Reveal>
      <Reveal><ProductCategories /></Reveal>
      <Reveal><IntroMessage /></Reveal>
    </>
  )
}
