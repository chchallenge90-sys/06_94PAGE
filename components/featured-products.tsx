import Image from "next/image"

const products = [
  {
    name: "Tailored Blazer",
    price: "298,000",
    image: "/images/product-1.jpg",
    tag: "NEW",
  },
  {
    name: "Cashmere Knit",
    price: "178,000",
    image: "/images/product-2.jpg",
    tag: null,
  },
  {
    name: "Silk Midi Dress",
    price: "358,000",
    image: "/images/product-3.jpg",
    tag: "BEST",
  },
  {
    name: "Leather Crossbody",
    price: "248,000",
    image: "/images/product-4.jpg",
    tag: null,
  },
]

export function FeaturedProducts() {
  return (
    <section className="px-6 py-24 lg:px-12 lg:py-32 bg-card">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 max-w-6xl mx-auto gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground mb-4 font-[var(--font-inter)] uppercase">
            Curation
          </p>
          <h2 className="text-4xl lg:text-5xl font-light text-foreground tracking-wide">
            Editor{"'"}s Picks
          </h2>
        </div>
        <a
          href="#"
          className="text-xs tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)] underline underline-offset-4"
        >
          VIEW ALL PRODUCTS
        </a>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <a key={product.name} href="#" className="group">
            <div className="relative aspect-[3/4] overflow-hidden mb-4">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {product.tag && (
                <span className="absolute top-3 left-3 bg-foreground text-primary-foreground text-[9px] tracking-[0.15em] px-2.5 py-1 font-[var(--font-inter)]">
                  {product.tag}
                </span>
              )}
            </div>
            <h3 className="text-sm lg:text-base font-light text-foreground tracking-wide mb-1">
              {product.name}
            </h3>
            <p className="text-xs text-muted-foreground font-[var(--font-inter)]">
              {product.price} won
            </p>
          </a>
        ))}
      </div>
    </section>
  )
}
