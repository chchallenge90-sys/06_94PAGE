"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Search, ShoppingBag, User, ChevronRight } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

const navLinks = [
  { label: "NEW", href: "#" },
  { label: "CLOTHING", href: "#" },
  { label: "ACCESSORIES", href: "#" },
  { label: "SHOES", href: "#" },
  { label: "EDITORIAL", href: "#" },
]

/** 사이트에서 판매하는 메뉴 구조 (카테고리·상품 수·링크) */
const salesMenuItems = [
  {
    label: "NEW ARRIVALS",
    href: "#new",
    count: null,
    sub: null,
  },
  {
    label: "CLOTHING",
    href: "#clothing",
    count: 42,
    sub: [
      { label: "Tops", href: "#clothing-tops" },
      { label: "Dresses", href: "#clothing-dresses" },
      { label: "Outerwear", href: "#clothing-outerwear" },
      { label: "Bottoms", href: "#clothing-bottoms" },
    ],
  },
  {
    label: "ACCESSORIES",
    href: "#accessories",
    count: 28,
    sub: [
      { label: "Bags", href: "#accessories-bags" },
      { label: "Jewelry", href: "#accessories-jewelry" },
      { label: "Scarves", href: "#accessories-scarves" },
    ],
  },
  {
    label: "SHOES",
    href: "#shoes",
    count: 18,
    sub: [
      { label: "Heels", href: "#shoes-heels" },
      { label: "Flats", href: "#shoes-flats" },
      { label: "Boots", href: "#shoes-boots" },
    ],
  },
  {
    label: "EDITORIAL",
    href: "#editorial",
    count: null,
    sub: null,
  },
]

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-4 lg:px-12">
        {/* Mobile menu toggle - 이 버튼으로 판매 메뉴(Sheet) 열기/닫기 */}
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="lg:hidden text-foreground"
          aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs tracking-[0.2em] text-foreground/70 hover:text-foreground transition-colors font-[var(--font-inter)] font-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Logo - 클릭 시 홈(/)으로 이동, 같은 페이지면 맨 위로 스크롤 */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <h1 className="text-2xl lg:text-3xl font-light tracking-[0.3em] text-foreground">
            MAISON
          </h1>
        </Link>

        {/* Right icons */}
        <div className="flex items-center gap-5">
          <button aria-label="Search" className="text-foreground/70 hover:text-foreground transition-colors">
            <Search className="h-4 w-4" />
          </button>
          <button aria-label="Account" className="hidden sm:block text-foreground/70 hover:text-foreground transition-colors">
            <User className="h-4 w-4" />
          </button>
          <button aria-label="Shopping bag" className="relative text-foreground/70 hover:text-foreground transition-colors">
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[9px] font-medium w-3.5 h-3.5 rounded-full flex items-center justify-center font-[var(--font-inter)]">
              0
            </span>
          </button>
        </div>
      </div>

      {/* 판매 메뉴 Sheet (버튼 클릭 시 왼쪽에서 슬라이드) */}
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <SheetContent
          side="left"
          className="w-[85vw] max-w-sm border-r bg-background p-0 lg:hidden"
          onPointerDownOutside={(e) => e.preventDefault()}
        >
          <SheetHeader className="border-b border-border px-6 py-4">
            <SheetTitle className="text-left text-xs tracking-[0.2em] text-muted-foreground font-[var(--font-inter)]">
              SHOP
            </SheetTitle>
          </SheetHeader>
          <nav
            className="flex flex-col overflow-y-auto py-4"
            aria-label="판매 메뉴"
          >
            {salesMenuItems.map((item) => (
              <div key={item.label} className="border-b border-border/60 last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between px-6 py-4 text-sm tracking-[0.12em] text-foreground hover:bg-muted/50 transition-colors font-[var(--font-inter)]"
                >
                  <span className="font-light">{item.label}</span>
                  {item.count != null && (
                    <span className="text-[10px] text-muted-foreground tracking-wider">
                      {item.count} products
                    </span>
                  )}
                  {item.sub && item.sub.length > 0 && (
                    <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                  )}
                </Link>
                {item.sub && item.sub.length > 0 && (
                  <div className="pb-3 pl-6 pr-4">
                    {item.sub.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="block py-2 text-xs tracking-[0.1em] text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)]"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 px-6">
              <Link
                href="#featured"
                onClick={() => setIsMenuOpen(false)}
                className="text-xs tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)] underline underline-offset-4"
              >
                Editor&apos;s Picks
              </Link>
              <span className="mx-2 text-muted-foreground/50">·</span>
              <Link
                href="#"
                onClick={() => setIsMenuOpen(false)}
                className="text-xs tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)] underline underline-offset-4"
              >
                View All Products
              </Link>
            </div>
          </nav>
        </SheetContent>
      </Sheet>

      {/* Announcement bar */}
      <div className="border-t border-border">
        <p className="text-center text-[10px] tracking-[0.15em] text-muted-foreground py-2 font-[var(--font-inter)]">
          COMPLIMENTARY SHIPPING ON ORDERS OVER 100,000 WON
        </p>
      </div>
    </header>
  )
}
