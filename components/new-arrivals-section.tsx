"use client"

import Image from "next/image"
import { useState } from "react"

const newArrivalsProducts = [
  {
    name: "Tailored Blazer",
    price: "298,000",
    image: "/images/new-arrival-1.png",
  },
  {
    name: "Silk Blouse",
    price: "168,000",
    image: "/images/product-2.jpg",
  },
  {
    name: "Wool Trench Coat",
    price: "428,000",
    image: "/images/product-3.jpg",
  },
  {
    name: "Linen Wide Pants",
    price: "198,000",
    image: "/images/product-4.jpg",
  },
]

const PLACEHOLDER_FIRST = "/placeholder.svg"

// public/images 폴더에 있는 파일명 그대로 사용 (확장자 대소문자 일치)
const FIRST_IMAGE_PATH = "/images/new-arrival-1.png"

function ProductCard({
  product,
  isFirst,
}: {
  product: (typeof newArrivalsProducts)[0]
  isFirst: boolean
}) {
  const [imgError, setImgError] = useState(false)
  const src = isFirst && imgError ? PLACEHOLDER_FIRST : product.image

  return (
    <a href="#" className="group">
      <div className="relative aspect-[3/4] overflow-hidden mb-4">
        {isFirst ? (
          /* 첫 번째 상품: 일반 img로 직접 로드 (캐시/Next Image 이슈 회피) */
          <img
            src={FIRST_IMAGE_PATH}
            alt={product.name}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              setImgError(true)
              ;(e.target as HTMLImageElement).src = PLACEHOLDER_FIRST
            }}
          />
        ) : (
          <Image
            src={src}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        )}
        <span className="absolute top-3 left-3 bg-foreground text-primary-foreground text-[9px] tracking-[0.15em] px-2.5 py-1 font-[var(--font-inter)]">
          NEW
        </span>
      </div>
      <h3 className="text-sm lg:text-base font-light text-foreground tracking-wide mb-1">
        {product.name}
      </h3>
      <p className="text-xs text-muted-foreground font-[var(--font-inter)]">
        {product.price} won
      </p>
    </a>
  )
}

export function NewArrivalsSection() {
  return (
    <section
      id="new"
      className="scroll-mt-24 px-6 py-24 lg:px-12 lg:py-32 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground mb-4 font-[var(--font-inter)] uppercase">
            New Arrivals
          </p>
          <h2 className="text-4xl lg:text-5xl font-light text-foreground tracking-wide">
            신상품
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {newArrivalsProducts.map((product, index) => (
            <ProductCard key={product.name} product={product} isFirst={index === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}
