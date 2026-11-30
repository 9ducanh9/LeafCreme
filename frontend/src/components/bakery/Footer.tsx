import { Facebook, Instagram, MessageCircle, Snowflake, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../layout/container'

const links = [
  { to: '/search', label: 'Menu bánh' },
  { to: '/gift-boxes', label: 'Hộp quà' },
  { to: '/contact', label: 'Liên hệ' },
  { to: '/policies', label: 'Chính sách' },
  { to: '/privacy-policy', label: 'Quyền riêng tư' },
  { to: '/data-deletion', label: 'Xoá dữ liệu' },
]

const primaryLinks = links.slice(0, 3)
const secondaryLinks = links.slice(3)

export default function Footer() {
  return <footer className="border-t border-border-subtle bg-bg-subtle">
    <Container className="py-12 sm:py-16">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.75fr_0.75fr_1fr]">
        <div><Link to="/" className="font-heading text-2xl font-semibold text-fg-strong">Leaf Creme</Link><p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-muted">Những chiếc bánh nhỏ cho những khoảnh khắc đáng nhớ — làm thủ công từ căn bếp Sài Gòn.</p></div>
        <div><h2 className="text-sm font-semibold uppercase tracking-caps text-fg-strong">Khám phá</h2><nav aria-label="Liên kết cuối trang" className="mt-4 flex flex-col items-start gap-3 text-sm">{primaryLinks.map((link) => <Link key={link.to} to={link.to} className="text-fg-muted transition-colors hover:text-brand-fg">{link.label}</Link>)}</nav></div>
        <nav aria-label="Chính sách và quyền riêng tư" className="flex flex-col items-start gap-3 pt-7 text-sm">{secondaryLinks.map((link) => <Link key={link.to} to={link.to} className="text-fg-muted transition-colors hover:text-brand-fg">{link.label}</Link>)}<Link to="/profile" className="inline-flex min-h-11 items-center rounded-md text-brand-fg focus-visible:ring-2 focus-visible:ring-focus md:hidden">Tài khoản</Link></nav>
        <div><h2 className="text-sm font-semibold uppercase tracking-caps text-fg-strong">Ghé thăm</h2><div className="mt-4 space-y-2 text-sm text-fg-muted"><p>123 Đường ABC, Quận 1, TP.HCM</p><p>Thứ 2 — Chủ nhật, 8:00 — 20:00</p><div className="flex gap-2 pt-2"><a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full p-2 hover:bg-bg-surface hover:text-brand-fg"><Facebook className="size-4" /></a><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full p-2 hover:bg-bg-surface hover:text-brand-fg"><Instagram className="size-4" /></a><a href="https://zalo.me" target="_blank" rel="noreferrer" aria-label="Zalo" className="rounded-full p-2 hover:bg-bg-surface hover:text-brand-fg"><MessageCircle className="size-4" /></a><a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="rounded-full p-2 hover:bg-bg-surface hover:text-brand-fg"><Twitter className="size-4" /></a></div></div></div>
      </div>
      <div className="mt-10 border-t border-border-subtle pt-6 text-sm text-fg-subtle"><p><Snowflake className="mr-1.5 inline size-3.5 text-brand-fg" aria-hidden="true" />© {new Date().getFullYear()} Leaf Creme. Chúc bạn một mùa Giáng sinh an lành và ngọt ngào.</p></div>
    </Container>
  </footer>
}
