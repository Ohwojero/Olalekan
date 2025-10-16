"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Heart, Eye, Sparkles } from "lucide-react"
import { useCart } from "@/lib/cart-context"

const newArrivals = [
  {
    id: 1,
    name: "Royal Blue Agbada",
    price: 85000,
    image: "/nigerian-agbada-royal-blue-traditional-wear.jpg",
    category: "Agbada",
    badge: "New",
  },
  {
    id: 2,
    name: "Premium Ankara Kaftan",
    price: 45000,
    image: "/ankara-kaftan-colorful-nigerian-fashion.jpg",
    category: "Ankara",
    badge: "New",
  },
  {
    id: 3,
    name: "Senator Style Outfit",
    price: 65000,
    image: "/senator-style-nigerian-native-wear.jpg",
    category: "Senator",
    badge: "New",
  },
  {
    id: 4,
    name: "Traditional Aso Oke",
    price: 95000,
    image: "/aso-oke-traditional-nigerian-fabric.jpg",
    category: "Aso Oke",
    badge: "New",
  },
]

export function NewArrivals() {
  const { addToCart } = useCart()

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-secondary/20 to-primary/20 border-2 border-secondary/30 shadow-lg shadow-secondary/10">
            <Sparkles className="h-4 w-4 text-secondary animate-pulse" />
            <span className="text-sm font-bold text-secondary">Just Arrived</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-balance">New Arrivals</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Discover our latest collection of premium Nigerian native wear, fresh from our designers
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newArrivals.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-2 border-border hover:border-primary/70 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 bg-card hover:-translate-y-2"
            >
              <CardContent className="p-0">
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground text-xs font-bold shadow-lg">
                    {product.badge}
                  </div>
                  {/* Quick Actions */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3">
                    <Button
                      size="icon"
                      className="rounded-full bg-white/90 text-black hover:bg-secondary hover:text-secondary-foreground hover:scale-110 transition-all duration-300 shadow-xl"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart className="h-5 w-5" />
                    </Button>
                    <Button
                      size="icon"
                      className="rounded-full bg-white/90 text-black hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 shadow-xl"
                    >
                      <Heart className="h-5 w-5" />
                    </Button>
                    <Button
                      size="icon"
                      className="rounded-full bg-white/90 text-black hover:bg-accent hover:text-accent-foreground hover:scale-110 transition-all duration-300 shadow-xl"
                    >
                      <Eye className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6 space-y-3 bg-gradient-to-b from-card to-card/50">
                  <div className="text-sm text-primary font-bold uppercase tracking-wide">{product.category}</div>
                  <h3 className="font-bold text-lg group-hover:text-primary transition-colors duration-300">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      ₦{product.price.toLocaleString()}
                    </span>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            className="border-2 border-primary/50 hover:border-primary bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary hover:to-secondary hover:text-primary-foreground font-bold px-8 py-6 text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            View All New Arrivals
          </Button>
        </div>
      </div>
    </section>
  )
}
