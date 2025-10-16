"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

const collections = [
  {
    title: "Agbada Collection",
    description: "Majestic flowing robes for special occasions",
    image: "/nigerian-agbada-traditional-wear-elegant.jpg",
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Ankara Styles",
    description: "Vibrant prints and modern cuts",
    image: "/ankara-fabric-nigerian-fashion-colorful.jpg",
    color: "from-secondary/20 to-secondary/5",
  },
  {
    title: "Kaftan Elegance",
    description: "Comfortable luxury for everyday wear",
    image: "/nigerian-kaftan-traditional-clothing-elegant.jpg",
    color: "from-primary/20 to-primary/5",
  },
]

export function FeaturedCollections() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Curated Collections</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Featured <span className="text-primary">Collections</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Explore our curated selection of traditional Nigerian attire, each piece telling a story of heritage and
            craftsmanship
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-2 border-border hover:border-primary/70 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 bg-card hover:-translate-y-2"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6 space-y-4 bg-gradient-to-b from-card to-card/50">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                    {collection.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{collection.description}</p>
                  <Link href="/collections">
                    <Button
                      variant="ghost"
                      className="group/btn p-0 h-auto font-semibold text-primary hover:text-secondary transition-all duration-300 relative"
                    >
                      <span className="relative z-10">View Collection</span>
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-2 transition-transform duration-300" />
                      <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover/btn:opacity-100 transition-opacity rounded" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
