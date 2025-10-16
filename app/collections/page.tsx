"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const collections = [
  {
    id: 1,
    name: "Royal Agbada Collection",
    description: "Majestic designs fit for royalty. Experience the grandeur of traditional Nigerian Agbada.",
    image: "/nigerian-agbada-royal-blue-traditional-wear.jpg",
    itemCount: 45,
    featured: true,
  },
  {
    id: 2,
    name: "Modern Ankara",
    description: "Contemporary Ankara designs that blend tradition with modern fashion sensibilities.",
    image: "/ankara-kaftan-colorful-nigerian-fashion.jpg",
    itemCount: 60,
    featured: true,
  },
  {
    id: 3,
    name: "Wedding Aso-Oke",
    description: "Premium Aso-Oke fabrics perfect for your special day. Handwoven with love.",
    image: "/aso-oke-traditional-nigerian-wedding-attire.jpg",
    itemCount: 35,
    featured: true,
  },
  {
    id: 4,
    name: "Senator Styles",
    description: "Sophisticated senator wear for the modern professional. Classic meets contemporary.",
    image: "/nigerian-senator-style-traditional-wear.jpg",
    itemCount: 40,
    featured: false,
  },
  {
    id: 5,
    name: "Luxury Lace",
    description: "Exquisite lace fabrics with intricate patterns. Elegance redefined.",
    image: "/lace-agbada-nigerian-traditional-luxury.jpg",
    itemCount: 30,
    featured: false,
  },
  {
    id: 6,
    name: "Casual Kaftan",
    description: "Comfortable and stylish kaftans for everyday wear. Tradition meets comfort.",
    image: "/traditional-kaftan-nigerian-wear.jpg",
    itemCount: 50,
    featured: false,
  },
]

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold text-balance">
                Our <span className="text-primary">Collections</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
                Curated collections that celebrate Nigerian heritage and contemporary style. Each piece tells a story of
                craftsmanship and cultural pride.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Collections */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Featured <span className="text-secondary">Collections</span>
              </h2>
              <p className="text-muted-foreground">Our most popular and exclusive collections</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {collections
                .filter((c) => c.featured)
                .map((collection) => (
                  <Card
                    key={collection.id}
                    className="group overflow-hidden border-2 border-border hover:border-primary/70 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 bg-card"
                  >
                    <CardContent className="p-0">
                      <div className="relative overflow-hidden aspect-[4/5]">
                        <img
                          src={collection.image || "/placeholder.svg"}
                          alt={collection.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                          <div className="space-y-2">
                            <div className="text-sm text-secondary font-semibold">{collection.itemCount} Items</div>
                            <h3 className="text-2xl font-bold">{collection.name}</h3>
                            <p className="text-sm text-gray-200 line-clamp-2">{collection.description}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <Link href="/shop">
                          <Button className="w-full bg-primary hover:bg-primary/90 group/btn">
                            Explore Collection
                            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </section>

        {/* All Collections */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                All <span className="text-primary">Collections</span>
              </h2>
              <p className="text-muted-foreground">Browse our complete range of traditional wear</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {collections.map((collection) => (
                <Card
                  key={collection.id}
                  className="group overflow-hidden border-2 border-border hover:border-secondary/70 transition-all duration-300 hover:shadow-xl hover:shadow-secondary/10 bg-card"
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden aspect-[16/9]">
                      <img
                        src={collection.image || "/placeholder.svg"}
                        alt={collection.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold">
                          {collection.itemCount} Items
                        </span>
                      </div>
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {collection.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{collection.description}</p>
                      <Link href="/shop">
                        <Button
                          variant="outline"
                          className="w-full hover:bg-primary hover:text-primary-foreground bg-transparent"
                        >
                          View Collection
                        </Button>
                      </Link>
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
