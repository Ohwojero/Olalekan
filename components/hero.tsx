"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const heroSlides = [
  {
    title: "Tradition Meets Elegance",
    subtitle: "Authentic Nigerian native wear",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ola1-CE5gU7SLaoMAQuR0a63qejzvcQ3Ng0.jpg",
    cta: "Explore Collections",
  },
  {
    title: "Royal Agbada Collection",
    subtitle: "Cultural heritage & style",
    image: "/nigerian-agbada-royal-blue-traditional-wear.jpg",
    cta: "Shop Agbada",
  },
  {
    title: "Premium Ankara Designs",
    subtitle: "Expert craftsmanship",
    image: "/ankara-kaftan-colorful-nigerian-fashion.jpg",
    cta: "View Ankara",
  },
]

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <section className="relative min-h-[90vh] bg-black overflow-hidden">
      <div className="container mx-auto px-4 h-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 min-h-[90vh] items-center py-12">
          {/* LEFT SIDE - CAROUSEL WITH TEXT */}
          <div className="relative h-[600px] lg:h-[700px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="relative h-full rounded-3xl overflow-hidden border-4 border-primary/30 shadow-2xl"
              >
                {/* Carousel Image */}
                <img
                  src={heroSlides[currentSlide].image || "/placeholder.svg"}
                  alt={heroSlides[currentSlide].title}
                  className="w-full h-full object-cover"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                {/* Text Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
                  {/* Badge with bounce animation */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 10,
                      delay: 0.2,
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-sm mb-4 w-fit"
                  >
                    <span className="text-sm font-medium text-primary">New Collection 2025</span>
                  </motion.div>

                  {/* Main Heading with bounce effect */}
                  <motion.h1
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      delay: 0.3,
                    }}
                    className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-4"
                  >
                    {heroSlides[currentSlide].title.split(" ").map((word, i) => {
                      if (word === "Tradition" || word === "Royal" || word === "Premium") {
                        return (
                          <span key={i} className="text-primary">
                            {word}{" "}
                          </span>
                        )
                      } else if (word === "Elegance" || word === "Agbada" || word === "Ankara") {
                        return (
                          <span key={i} className="text-secondary">
                            {word}{" "}
                          </span>
                        )
                      }
                      return (
                        <span key={i} className="text-white">
                          {word}{" "}
                        </span>
                      )
                    })}
                  </motion.h1>

                  {/* Subheading with bounce */}
                  <motion.p
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      delay: 0.4,
                    }}
                    className="text-lg md:text-xl text-gray-200 max-w-xl text-pretty leading-relaxed mb-6"
                  >
                    {heroSlides[currentSlide].subtitle}
                  </motion.p>

                  {/* CTA Button with stagger animation */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      delay: 0.5,
                    }}
                  >
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                      {heroSlides[currentSlide].cta}
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-sm transition-all"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-sm transition-all"
              aria-label="Next slide"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "w-12 bg-primary" : "w-2 bg-white/50 hover:bg-white/70"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - 2 STACKED IMAGES */}
          <div className="relative h-[600px] lg:h-[700px] hidden lg:block">
            {/* Top Image */}
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-0 right-0 w-[70%] h-[55%] rounded-2xl overflow-hidden border-4 border-primary/30 shadow-2xl"
            >
              <img
                src="/nigerian-agbada-royal-blue-traditional-wear.jpg"
                alt="Nigerian Traditional Wear"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>

            {/* Bottom Image */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute bottom-0 left-0 w-[70%] h-[55%] rounded-2xl overflow-hidden border-4 border-secondary/30 shadow-2xl"
            >
              <img
                src="/ankara-kaftan-colorful-nigerian-fashion.jpg"
                alt="Agbada Collection"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent" />
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute top-20 right-10 w-24 h-24 rounded-full bg-secondary/10 blur-2xl" />
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-secondary/5 blur-3xl" />
    </section>
  )
}
