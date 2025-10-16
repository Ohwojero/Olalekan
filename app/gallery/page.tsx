"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { X, ShoppingCart, Heart, Sparkles } from "lucide-react"
import { useCart } from "@/lib/cart-context"

const galleryImages = [
  {
    id: 1,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ola1-CE5gU7SLaoMAQuR0a63qejzvcQ3Ng0.jpg",
    alt: "Traditional Nigerian Attire",
    category: "Featured",
    name: "Premium Traditional Set",
    price: 125000,
  },
  {
    id: 2,
    src: "/nigerian-agbada-royal-blue-traditional-wear.jpg",
    alt: "Royal Agbada",
    category: "Agbada",
    name: "Royal Blue Agbada",
    price: 85000,
  },
  {
    id: 3,
    src: "/ankara-kaftan-colorful-nigerian-fashion.jpg",
    alt: "Ankara Kaftan",
    category: "Ankara",
    name: "Ankara Kaftan Deluxe",
    price: 45000,
  },
  {
    id: 4,
    src: "/aso-oke-traditional-nigerian-wedding-attire.jpg",
    alt: "Aso-Oke Wedding",
    category: "Wedding",
    name: "Aso-Oke Wedding Set",
    price: 150000,
  },
  {
    id: 5,
    src: "/nigerian-senator-style-traditional-wear.jpg",
    alt: "Senator Style",
    category: "Senator",
    name: "Senator Style Premium",
    price: 65000,
  },
  {
    id: 6,
    src: "/lace-agbada-nigerian-traditional-luxury.jpg",
    alt: "Lace Agbada",
    category: "Luxury",
    name: "Luxury Lace Agbada",
    price: 95000,
  },
  {
    id: 7,
    src: "/ankara-suit-modern-nigerian-fashion.jpg",
    alt: "Ankara Suit",
    category: "Ankara",
    name: "Modern Ankara Suit",
    price: 65000,
  },
  {
    id: 8,
    src: "/traditional-kaftan-nigerian-wear.jpg",
    alt: "Traditional Kaftan",
    category: "Kaftan",
    name: "Traditional Kaftan",
    price: 55000,
  },
  {
    id: 9,
    src: "/embroidered-agbada-luxury-nigerian.jpg",
    alt: "Embroidered Agbada",
    category: "Luxury",
    name: "Embroidered Luxury Agbada",
    price: 110000,
  },
]

const categories = ["All", "Featured", "Agbada", "Ankara", "Wedding", "Senator", "Luxury", "Kaftan"]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null)
  const { addToCart } = useCart()

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-secondary/10 via-background to-primary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border-2 border-primary/30 shadow-lg">
                <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                <span className="text-sm font-bold text-primary">Visual Showcase</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-balance">
                Our <span className="text-secondary">Gallery</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
                Explore our stunning collection of Nigerian native wear. Each piece represents the perfect fusion of
                tradition and modern elegance.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 border-b border-border sticky top-20 bg-background/95 backdrop-blur z-40">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? "bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground hover:from-secondary/90 hover:to-secondary/70 font-bold shadow-lg"
                      : "hover:bg-secondary/10 hover:text-secondary hover:border-secondary/50 transition-all duration-300"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image) => (
                <div
                  key={image.id}
                  className="group relative overflow-hidden rounded-lg aspect-[3/4] cursor-pointer border-2 border-border hover:border-primary/70 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-4">
                      <div className="text-sm text-secondary font-bold uppercase tracking-wide">{image.category}</div>
                      <div className="text-xl font-bold">{image.name}</div>
                      <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        ₦{image.price.toLocaleString()}
                      </div>
                      <div className="flex gap-3 pt-2">
                        <Button
                          className="flex-1 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                          onClick={(e) => {
                            e.stopPropagation()
                            addToCart(image)
                          }}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Button
                          size="icon"
                          className="bg-white/90 text-black hover:bg-secondary hover:text-secondary-foreground hover:scale-110 transition-all duration-300 shadow-lg"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Heart className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-6 w-6" />
            </Button>
            <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
              <img
                src={selectedImage.src || "/placeholder.svg"}
                alt={selectedImage.alt}
                className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
              />
              <div className="mt-6 text-center text-white space-y-4">
                <div className="text-secondary font-bold uppercase tracking-wide">{selectedImage.category}</div>
                <div className="text-2xl font-bold">{selectedImage.name}</div>
                <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  ₦{selectedImage.price.toLocaleString()}
                </div>
                <div className="flex gap-4 justify-center pt-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    onClick={() => {
                      addToCart(selectedImage)
                      setSelectedImage(null)
                    }}
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    size="lg"
                    className="bg-white/90 text-black hover:bg-secondary hover:text-secondary-foreground hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    <Heart className="h-5 w-5 mr-2" />
                    Add to Wishlist
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
