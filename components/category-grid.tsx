import Image from "next/image"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    title: "Clothing",
    subtitle: "42 PRODUCTS",
    image: "/images/category-clothing.jpg",
  },
  {
    title: "Accessories",
    subtitle: "28 PRODUCTS",
    image: "/images/category-accessories.jpg",
  },
  {
    title: "Shoes",
    subtitle: "18 PRODUCTS",
    image: "/images/category-shoes.jpg",
  },
]

export function CategoryGrid() {
  return (
    <section className="px-6 py-24 lg:px-12 lg:py-32">
      {/* Section header */}
      <div className="text-center mb-16">
        <p className="text-[10px] tracking-[0.3em] text-muted-foreground mb-4 font-[var(--font-inter)] uppercase">
          Collections
        </p>
        <h2 className="text-4xl lg:text-5xl font-light text-foreground tracking-wide">
          Shop by Category
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 max-w-6xl mx-auto">
        {categories.map((cat) => (
          <a
            key={cat.title}
            href="#"
            className="group relative aspect-[3/4] overflow-hidden"
          >
            <Image
              src={cat.image}
              alt={cat.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <p className="text-[9px] tracking-[0.2em] text-background/70 mb-2 font-[var(--font-inter)]">
                {cat.subtitle}
              </p>
              <div className="flex items-end justify-between">
                <h3 className="text-2xl lg:text-3xl font-light text-background tracking-wide">
                  {cat.title}
                </h3>
                <ArrowRight className="h-4 w-4 text-background/60 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
