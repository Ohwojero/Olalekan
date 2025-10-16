"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Heart, ShoppingCart, Star } from "lucide-react"
import { useCart } from "@/lib/cart-context"

const products = [
  {
    id: 1,
    name: "Royal Agbada Set",
    price: "₦85,000",
    rating: 5,
    image: "/nigerian-agbada-royal-blue-traditional-wear.jpg",
    category: "Agbada",
  },
  {
    id: 2,
    name: "Ankara Kaftan",
    price: "₦45,000",
    rating: 5,
    image: "/ankara-kaftan-colorful-nigerian-fashion.jpg",
    category: "Kaftan",
  },
  {
    id: 3,
    name: "Aso-Oke Ensemble",
    price: "₦120,000",
    rating: 5,
    image: "/aso-oke-traditional-nigerian-wedding-attire.jpg",
    category: "Aso-Oke",
  },
  {
    id: 4,
    name: "Senator Style",
    price: "₦55,000",
    rating: 4,
    image: "/nigerian-senator-style-traditional-wear.jpg",
    category: "Senator",
  },
  {
    id: 5,
    name: "Lace Agbada",
    price: "₦95,000",
    rating: 5,
    image: "/lace-agbada-nigerian-traditional-luxury.jpg",
    category: "Agbada",
  },
  {
    id: 6,
    name: "Ankara Suit",
    price: "₦65,000",
    rating: 5,
    image: "/ankara-suit-modern-nigerian-fashion.jpg",
    category: "Ankara",
  },
]

export function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(3)
  const { addToCart } = useCart()

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1)
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2)
      } else {
        setItemsPerView(3)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const maxIndex = Math.max(0, products.length - itemsPerView)

  const next = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-2">
            <h2 className="text-4xl md:text-5xl font-bold">
              Trending <span className="text-secondary">Styles</span>
            </h2>
            <p className="text-muted-foreground">Handpicked selections for the modern Nigerian</p>
          </div>
          <div className="hidden md:flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full border-2 border-primary/50 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground hover:border-transparent bg-transparent transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full border-2 border-primary/50 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground hover:border-transparent bg-transparent transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out gap-6"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0"
                style={{ width: `calc(${100 / itemsPerView}% - ${((itemsPerView - 1) * 24) / itemsPerView}px)` }}
              >
                <Card className="group overflow-hidden border-2 border-border hover:border-primary/70 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 bg-card hover:-translate-y-2">
                  <CardContent className="p-0">
                    {/* Image Container */}
                    <div className="relative overflow-hidden aspect-[3/4] bg-muted">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      {/* Overlay Actions */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3">
                        <Button
                          size="icon"
                          className="rounded-full bg-white/90 text-black hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 shadow-xl"
                        >
                          <Heart className="h-5 w-5" />
                        </Button>
                        <Button
                          size="icon"
                          className="rounded-full bg-white/90 text-black hover:bg-secondary hover:text-secondary-foreground hover:scale-110 transition-all duration-300 shadow-xl"
                          onClick={() =>
                            addToCart({
                              id: product.id,
                              name: product.name,
                              price: Number.parseInt(product.price.replace(/[₦,]/g, "")),
                              image: product.image,
                              category: product.category,
                            })
                          }
                        >
                          <ShoppingCart className="h-5 w-5" />
                        </Button>
                      </div>
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground text-xs font-bold shadow-lg">
                          {product.category}
                        </span>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-5 space-y-3 bg-gradient-to-b from-card to-card/50">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 transition-all duration-300 ${
                              i < product.rating
                                ? "fill-secondary text-secondary"
                                : "fill-muted-foreground/20 text-muted-foreground/20"
                            }`}
                          />
                        ))}
                      </div>
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-2xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                          {product.price}
                        </span>
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                          onClick={() =>
                            addToCart({
                              id: product.id,
                              name: product.name,
                              price: Number.parseInt(product.price.replace(/[₦,]/g, "")),
                              image: product.image,
                              category: product.category,
                            })
                          }
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden justify-center gap-2 mt-8">
          <Button
            variant="outline"
            size="icon"
            onClick={prev}
            className="rounded-full border-2 border-primary/50 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground hover:border-transparent bg-transparent transition-all duration-300 shadow-lg"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={next}
            className="rounded-full border-2 border-primary/50 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground hover:border-transparent bg-transparent transition-all duration-300 shadow-lg"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 bg-gradient-to-r from-primary to-secondary shadow-lg"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
