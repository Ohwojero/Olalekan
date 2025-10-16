"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Chukwudi Okafor",
    role: "Business Executive",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ola1-CE5gU7SLaoMAQuR0a63qejzvcQ3Ng0.jpg",
    rating: 5,
    text: "The quality and craftsmanship are exceptional. I wore my Agbada to a wedding and received countless compliments. Truly authentic Nigerian fashion!",
  },
  {
    name: "Amina Bello",
    role: "Fashion Enthusiast",
    image: "/nigerian-woman-professional-portrait.png",
    rating: 5,
    text: "I love how they blend traditional designs with modern aesthetics. The Ankara collection is absolutely stunning and fits perfectly!",
  },
  {
    name: "Emeka Nwosu",
    role: "Entrepreneur",
    image: "/nigerian-man-professional-portrait.jpg",
    rating: 5,
    text: "Outstanding service and attention to detail. The custom order process was seamless, and the final product exceeded my expectations.",
  },
  {
    name: "Fatima Ibrahim",
    role: "Fashion Designer",
    image: "/nigerian-woman-fashion-designer.jpg",
    rating: 5,
    text: "As a designer myself, I appreciate the attention to detail and quality of fabrics. Olalekan Award sets the standard for Nigerian native wear.",
  },
  {
    name: "Tunde Adeyemi",
    role: "Corporate Professional",
    image: "/nigerian-man-corporate.jpg",
    rating: 5,
    text: "Perfect fit, excellent customer service, and timely delivery. I've ordered multiple pieces and they never disappoint!",
  },
  {
    name: "Ngozi Okeke",
    role: "Event Planner",
    image: "/nigerian-woman-event-planner.jpg",
    rating: 5,
    text: "I recommend Olalekan Award to all my clients. The quality and elegance of their designs always make a statement at events.",
  },
]

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollAmount = 0
    const scrollSpeed = 0.5

    const scroll = () => {
      scrollAmount += scrollSpeed
      if (scrollContainer) {
        scrollContainer.scrollLeft = scrollAmount

        // Reset scroll when reaching the end
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0
        }
      }
    }

    const intervalId = setInterval(scroll, 20)

    return () => clearInterval(intervalId)
  }, [])

  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials]

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 mb-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            What Our <span className="text-primary">Customers Say</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Join thousands of satisfied customers who trust us for their traditional wear needs
          </p>
        </div>
      </div>

      {/* Scrolling Testimonials */}
      <div ref={scrollRef} className="flex gap-6 overflow-x-hidden" style={{ scrollBehavior: "auto" }}>
        {duplicatedTestimonials.map((testimonial, index) => (
          <Card
            key={index}
            className="flex-shrink-0 w-[350px] md:w-[400px] border-2 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 bg-card"
          >
            <CardContent className="p-8 space-y-6">
              {/* Quote Icon */}
              <div className="flex justify-between items-start">
                <Quote className="h-10 w-10 text-secondary/30" />
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-muted-foreground leading-relaxed italic min-h-[120px]">"{testimonial.text}"</p>

              {/* Customer Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
