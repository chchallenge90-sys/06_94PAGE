import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function EditorialBanner() {
  return (
    <section className="px-6 py-24 lg:px-12 lg:py-32">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/images/editorial.jpg"
            alt="Editorial feature - Spring collection lifestyle"
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center lg:pl-8">
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground mb-6 font-[var(--font-inter)] uppercase">
            The Journal
          </p>
          <h2 className="text-4xl lg:text-5xl font-light text-foreground tracking-wide leading-[1.1] mb-6 text-balance">
            The Art of
            <br />
            <span className="italic font-normal">Effortless Style</span>
          </h2>
          <p className="text-sm lg:text-base text-muted-foreground leading-relaxed mb-10 max-w-md font-[var(--font-inter)] font-light">
            Explore how our designers merge contemporary silhouettes with
            timeless craftsmanship, creating pieces that transcend seasons
            and define personal style.
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-3 text-xs tracking-[0.2em] text-foreground font-[var(--font-inter)] self-start"
          >
            READ MORE
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}
