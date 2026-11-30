import { ArrowUpRight, Snowflake, Sparkles } from 'lucide-react'
import Button from '../ui/Button'
import { useLeafieContext } from '../../contexts/LeafieContext'

export default function HeroBanner() {
  const { openChat } = useLeafieContext()

  return (
    <>
      <section className="christmas-hero" aria-label="Câu chuyện Leaf Creme">
        <div className="christmas-hero-media">
          <img
            src="/seasonal/christmas-dark-hero.jpg"
            alt="Bánh kem Giáng sinh phủ chocolate đậm vị, quả mọng đỏ và nhánh hương thảo bên ánh nến ấm"
            width="1920"
            height="1080"
            loading="eager"
            className="christmas-hero-image"
          />
          <span className="christmas-image-caption">Bánh mẫu mùa Giáng sinh từ căn bếp Leaf Creme</span>
        </div>
        <div className="christmas-hero-content">
          <div className="christmas-hero-copy">
            <p className="christmas-eyebrow">
              <span className="christmas-eyebrow-line" aria-hidden="true" />
              <Snowflake className="size-3.5" aria-hidden="true" />
              <span>Góc bếp tháng Mười Hai · Mùa Giáng sinh</span>
            </p>
            <h1>Leaf Creme</h1>
            <h2>
              <span className="christmas-desktop-copy">Mùa đông ghé ngõ, căn bếp nhỏ lại đỏ đèn nướng bánh.</span>
              <span className="christmas-mobile-copy">Đêm Giáng sinh, gói trọn vị ngọt ấm.</span>
            </h2>
            <p className="christmas-hero-description">
              <span className="christmas-desktop-copy">Vẫn là cốt bánh mềm và lớp kem tươi thanh nhẹ mỗi ngày, tụi mình thêm chút hương quế ấm, chocolate đậm vị và quả mọng đỏ cho những buổi sum vầy cuối năm.</span>
              <span className="christmas-mobile-copy">Chocolate đậm vị, dâu rừng chua dịu và hương quế ấm áp cho đêm Giáng sinh.</span>
            </p>
            <div className="christmas-hero-actions">
              <Button href="/search" variant="primary" size="lg">
                <span>Xem menu bánh hôm nay</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
              <button type="button" onClick={openChat} className="christmas-hero-glass-btn">
                <Sparkles className="size-4" aria-hidden="true" />
                <span>Nhờ Leafie chọn bánh</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="christmas-season-ribbon py-3">
        <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-x-6 gap-y-1.5 px-4 text-xs text-fg-muted sm:px-6 lg:px-8">
          <span>Bánh làm thủ công từng mẻ nhỏ</span>
          <span className="text-brand-fg/60" aria-hidden="true">·</span>
          <span>Menu mùa Giáng sinh phục vụ đến hết 31/12</span>
          <span className="hidden text-brand-fg/60 sm:inline" aria-hidden="true">·</span>
          <span className="hidden sm:inline">Đặt trước 2 giờ để bếp kịp chuẩn bị bánh mới</span>
        </div>
      </div>
    </>
  )
}
