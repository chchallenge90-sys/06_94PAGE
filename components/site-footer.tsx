import Link from "next/link"

const footerLinks = {
  Shop: ["New Arrivals", "Clothing", "Accessories", "Shoes", "Sale"],
  Help: ["Shipping & Returns", "Size Guide", "FAQ", "Contact Us"],
  About: ["Our Story", "Sustainability", "Careers", "Press"],
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="px-6 py-16 lg:px-12 lg:py-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="text-2xl font-light tracking-[0.3em] text-foreground">
              MAISON
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed mt-4 max-w-[200px] font-[var(--font-inter)] font-light">
              Curated collections of premium women{"'"}s fashion for the modern woman.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[10px] tracking-[0.25em] text-foreground mb-6 font-[var(--font-inter)] uppercase">
                {title}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)] font-light"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-muted-foreground font-[var(--font-inter)]">
            2026 MAISON. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)]">
              Instagram
            </a>
            <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)]">
              Pinterest
            </a>
            <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)]">
              KakaoTalk
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
