"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart, Star, Filter } from "lucide-react"
import { useCart } from "@/lib/cart-context"

const products = [
  {
    id: 1,
    name: "Royal Agbada Set",
    price: "₦85,000",
    priceNumber: 85000,
    rating: 5,
    image: "/nigerian-agbada-royal-blue-traditional-wear.jpg",
    category: "Agbada",
    description: "Luxurious royal blue Agbada with intricate embroidery",
  },
  {
    id: 2,
    name: "Ankara Kaftan",
    price: "₦45,000",
    priceNumber: 45000,
    rating: 5,
    image: "/ankara-kaftan-colorful-nigerian-fashion.jpg",
    category: "Kaftan",
    description: "Vibrant Ankara print kaftan with modern cut",
  },
  {
    id: 3,
    name: "Aso-Oke Ensemble",
    price: "₦120,000",
    priceNumber: 120000,
    rating: 5,
    image: "/aso-oke-traditional-nigerian-wedding-attire.jpg",
    category: "Aso-Oke",
    description: "Premium Aso-Oke fabric perfect for weddings",
  },
  {
    id: 4,
    name: "Senator Style",
    price: "₦55,000",
    priceNumber: 55000,
    rating: 4,
    image: "/nigerian-senator-style-traditional-wear.jpg",
    category: "Senator",
    description: "Classic senator style with contemporary flair",
  },
  {
    id: 5,
    name: "Lace Agbada",
    price: "₦95,000",
    priceNumber: 95000,
    rating: 5,
    image: "/lace-agbada-nigerian-traditional-luxury.jpg",
    category: "Agbada",
    description: "Elegant lace Agbada for special occasions",
  },
  {
    id: 6,
    name: "Ankara Suit",
    price: "₦65,000",
    priceNumber: 65000,
    rating: 5,
    image: "/ankara-suit-modern-nigerian-fashion.jpg",
    category: "Ankara",
    description: "Modern Ankara suit with tailored fit",
  },
  {
    id: 7,
    name: "Traditional Kaftan",
    price: "₦50,000",
    priceNumber: 50000,
    rating: 5,
    image: "/traditional-kaftan-nigerian-wear.jpg",
    category: "Kaftan",
    description: "Comfortable traditional kaftan for everyday wear",
  },
  {
    id: 8,
    name: "Embroidered Agbada",
    price: "₦110,000",
    priceNumber: 110000,
    rating: 5,
    image: "/embroidered-agbada-luxury-nigerian.jpg",
    category: "Agbada",
    description: "Hand-embroidered Agbada with gold threading",
  },
]

const categories = ["All", "Agbada", "Kaftan", "Ankara", "Senator", "Aso-Oke"]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const { addToCart } = useCart()

  const filteredProducts =
    selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  const handleAddToCart = (product: (typeof products)[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      priceNumber: product.priceNumber,
      image: product.image,
      category: product.category,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-balance">
                Our <span className="text-primary">Collection</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                Explore our curated selection of premium Nigerian native wear
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <Filter className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? "bg-primary hover:bg-primary/90"
                      : "hover:bg-primary/10 hover:text-primary"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className="group overflow-hidden border-2 border-border hover:border-primary/70 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 bg-card"
                >
                  <CardContent className="p-0">
                    {/* Image Container */}
                    <div className="relative overflow-hidden aspect-[3/4] bg-muted">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Overlay Actions */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                        <Button
                          size="icon"
                          className="rounded-full bg-background text-foreground hover:bg-secondary hover:text-secondary-foreground"
                        >
                          <Heart className="h-5 w-5" />
                        </Button>
                        <Button
                          size="icon"
                          onClick={() => handleAddToCart(product)}
                          className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                          <ShoppingCart className="h-5 w-5" />
                        </Button>
                      </div>
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold">
                          {product.category}
                        </span>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < product.rating ? "fill-secondary text-secondary" : "fill-muted text-muted"
                            }`}
                          />
                        ))}
                      </div>
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-2xl font-bold text-secondary">{product.price}</span>
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(product)}
                          className="bg-primary hover:bg-primary/90"
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
