import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full text-center px-6 pt-32 pb-20">
        <p className="text-xs tracking-[0.3em] text-background/80 mb-6 font-[var(--font-inter)] font-light">
          2026 SPRING COLLECTION
        </p>
        <h2 className="text-5xl sm:text-6xl lg:text-8xl font-light leading-[0.95] text-balance text-background tracking-wide mb-8">
          Timeless Elegance,
          <br />
          <span className="italic font-normal">Redefined</span>
        </h2>
        <p className="text-sm lg:text-base text-background/70 max-w-md leading-relaxed mb-10 font-[var(--font-inter)] font-light">
          Discover our carefully curated collection of modern essentials
          designed for the discerning woman.
        </p>
        <a
          href="#"
          className="group inline-flex items-center gap-3 text-xs tracking-[0.2em] text-background border border-background/40 px-8 py-3.5 hover:bg-background hover:text-foreground transition-all duration-300 font-[var(--font-inter)]"
        >
          EXPLORE COLLECTION
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[9px] tracking-[0.2em] text-background/50 font-[var(--font-inter)]">SCROLL</span>
        <div className="w-px h-8 bg-background/30" />
      </div>
    </section>
  )
}
