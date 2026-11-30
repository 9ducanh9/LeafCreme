import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Snowflake } from 'lucide-react'
import ChristmasDecorations from '../bakery/ChristmasDecorations'
import Header from '../bakery/Header'
import MobileBottomNav from '../bakery/MobileBottomNav'
import Footer from '../bakery/Footer'
import { useLeafieContext } from '../../contexts/LeafieContext'
import { useCart } from '../../contexts/CartContext'
import { useRouteAnnouncer } from '../../hooks/useRouteAnnouncer'

interface MainLayoutProps { children: ReactNode; showFooter?: boolean }

const LeafieChatPanel = lazy(() => import('../leafie/LeafieChatPanel'))
const CartDrawer = lazy(() => import('../cart/CartDrawer'))

export default function MainLayout({ children, showFooter = true }: MainLayoutProps) {
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const isAdminRoute = location.pathname.startsWith('/admin')
  const isAccountEntry = ['/login', '/register', '/verify-email', '/auth/callback'].includes(location.pathname)
  const { isOpen, messages, loading, error, retryMessage, openChat, closeChat, sendMessage, clearHistory } = useLeafieContext()
  const { isCartDrawerOpen, closeCartDrawer } = useCart()
  const [hasOpenedLeafie, setHasOpenedLeafie] = useState(isOpen)
  const [hasOpenedCart, setHasOpenedCart] = useState(isCartDrawerOpen)
  useRouteAnnouncer()

  useEffect(() => {
    if (isOpen) setHasOpenedLeafie(true)
  }, [isOpen])

  useEffect(() => {
    if (isCartDrawerOpen) setHasOpenedCart(true)
  }, [isCartDrawerOpen])

  useEffect(() => {
    if (isAdminRoute) return
    mainRef.current?.focus({ preventScroll: true })
  }, [location.pathname, isAdminRoute])

  if (isAdminRoute) return <>{children}</>

  return <div className="christmas-storefront flex min-h-screen flex-col bg-bg-canvas">
    <a href="#main-content" className="skip-link">Bỏ qua đến nội dung chính</a>
    <ChristmasDecorations />
    <Header />
    <div className="sr-only" aria-live="polite" aria-atomic="true">Đã chuyển đến {location.pathname === '/' ? 'trang chủ' : location.pathname.replace(/\//g, ' ')}</div>
    <main id="main-content" ref={mainRef} tabIndex={-1} className={`min-w-0 flex-1 outline-none ${location.pathname.startsWith('/products/') ? 'christmas-product' : ''}`}>{children}</main>
    {showFooter && <Footer />}
    <MobileBottomNav />
    {!isAccountEntry && !isOpen && !isCartDrawerOpen && <button type="button" onClick={openChat} aria-label="Mở Leafie" className="christmas-leafie-launcher">
      <img src="/branding/liceria.png" alt="" aria-hidden="true" />
      <span>Hỏi Leafie nhé?</span><Snowflake className="size-4" aria-hidden="true" />
    </button>}
    {hasOpenedLeafie && (
      <Suspense fallback={null}>
        <LeafieChatPanel isOpen={isOpen} messages={messages} loading={loading} error={error} onRetry={retryMessage} onClose={closeChat} onSendMessage={sendMessage} onSuggestionSelect={sendMessage} onClearHistory={clearHistory} />
      </Suspense>
    )}
    {hasOpenedCart && (
      <Suspense fallback={null}>
        <CartDrawer isOpen={isCartDrawerOpen} onClose={closeCartDrawer} />
      </Suspense>
    )}
  </div>
}
