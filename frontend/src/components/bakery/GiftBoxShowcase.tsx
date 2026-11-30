import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Card, { CardBody, CardFooter, CardMedia, CardTitle } from '../ui/Card'
import Badge from '../ui/Badge'
import { formatPrice } from '../../utils/formatPrice'
import { Container, Section } from '../layout'

interface FeaturedBox {
  id: string
  name: string
  subtitle: string
  description: string
  price: number
  imageUrl: string
  tags: { text: string; variant: 'brand' | 'warning' }[]
  highlights: string
}

const FEATURED_GIFT_BOXES: FeaturedBox[] = [
  {
    id: '9',
    name: 'Hộp Quà Bánh Vuông Đa Vị Leaf Creme',
    subtitle: 'Bộ sưu tập 16 vị bánh petit four & tiramisu signature',
    description: '16 viên bánh vuông nhỏ xốp mịn với đầy đủ vị signature: Matcha Uji, Tiramisu Cà phê, Mousse dâu tươi, chanh dây, việt quất và dark chocolate.',
    price: 420000,
    imageUrl: '/seasonal/leaf-creme-square-gift-box.jpg',
    tags: [
      { text: 'Quà tặng tốt nhất', variant: 'brand' },
      { text: 'Mới', variant: 'brand' },
    ],
    highlights: '16 viên bánh mini · Hộp nắp mở nơ lụa',
  },
  {
    id: '4',
    name: 'Hộp Quà Lễ Hội Giáng Sinh',
    subtitle: 'Bộ sưu tập bánh ngọt ấm áp cho mùa lễ hội cuối năm',
    description: 'Hộp quà lễ hội tuyển chọn Tiramisu Classic, Mousse Chocolate, Bông lan Vanilla và 24 viên Macaron phủ đường tuyết, thắt nơ lụa đỏ sang trọng.',
    price: 580000,
    imageUrl: '/seasonal/leaf-creme-christmas-gift-box.jpg',
    tags: [
      { text: 'Giới hạn', variant: 'warning' },
      { text: 'Mùa Giáng sinh', variant: 'brand' },
    ],
    highlights: 'Tiramisu · Mousse · Bông lan · 24 Macaron',
  },
]

export default function GiftBoxShowcase() {
  return (
    <Section tone="canvas" className="py-12 sm:py-16">
      <Container>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="christmas-eyebrow mb-2 text-xs font-semibold uppercase tracking-caps text-brand-fg">
              —— Hộp quà trao tay · Giáng sinh 2026
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-fg-strong sm:text-3xl">
              Gói ghém yêu thương trong từng chiếc hộp
            </h2>
            <p className="mt-2 text-sm text-fg-muted sm:text-base">
              Dành cho những cuộc hẹn ngọt ngào, những dịp sum vầy hay một lời cảm ơn gửi gắm bằng hương vị thanh lành.
            </p>
          </div>
          <Link
            to="/gift-boxes"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-fg transition-colors hover:text-fg-strong"
          >
            <span>Xem tất cả hộp quà</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-normal group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_GIFT_BOXES.map((box) => (
            <Card
              key={box.id}
              interactive
              className="christmas-glass-card group relative overflow-hidden p-0"
            >
              <div className="grid grid-cols-1 sm:grid-cols-[48%_52%]">
                <CardMedia className="relative aspect-square sm:aspect-auto sm:h-full">
                  <img
                    src={box.imageUrl}
                    alt={box.name}
                    className="h-full w-full object-cover transition-transform duration-slow group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                    {box.tags.map((tag) => (
                      <Badge key={tag.text} variant={tag.variant}>
                        {tag.text}
                      </Badge>
                    ))}
                  </div>
                </CardMedia>

                <div className="flex flex-col justify-between p-5 sm:p-6">
                  <CardBody className="gap-2.5 p-0">
                    <span className="text-xs font-medium text-brand-fg">
                      {box.highlights}
                    </span>
                    <CardTitle className="text-lg font-semibold leading-snug">
                      <Link
                        to={`/gift-boxes/${box.id}`}
                        className="outline-none after:absolute after:inset-0 after:z-raised after:content-['']"
                      >
                        {box.name}
                      </Link>
                    </CardTitle>
                    <p className="text-xs text-fg-muted sm:text-sm">
                      {box.subtitle}
                    </p>
                    <p className="line-clamp-2 text-xs text-fg-muted leading-relaxed">
                      {box.description}
                    </p>
                  </CardBody>

                  <CardFooter className="mt-4 justify-between border-t border-border-subtle p-0 pt-4">
                    <div>
                      <span className="block text-xs text-fg-muted">Giá set quà</span>
                      <span className="text-lg font-semibold text-fg-strong">
                        {formatPrice(box.price)}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-fg group-hover:translate-x-0.5 transition-transform">
                      Chi tiết <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </CardFooter>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  )
}
