import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Heart, Sparkles } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Quality Craftsmanship",
    description: "Every piece is meticulously crafted by skilled artisans with decades of experience.",
  },
  {
    icon: Heart,
    title: "Cultural Heritage",
    description: "We preserve and celebrate Nigerian traditions through authentic designs and techniques.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction is our priority. We provide personalized service and custom tailoring.",
  },
  {
    icon: Sparkles,
    title: "Modern Innovation",
    description: "Blending traditional aesthetics with contemporary fashion trends for the modern Nigerian.",
  },
]

const team = [
  {
    name: "Olalekan Award",
    role: "Founder & Creative Director",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ola1-CE5gU7SLaoMAQuR0a63qejzvcQ3Ng0.jpg",
    bio: "With over 15 years of experience in traditional Nigerian fashion.",
  },
  {
    name: "Adebayo Johnson",
    role: "Master Tailor",
    image: "/nigerian-man-professional-portrait.jpg",
    bio: "Expert in Agbada and traditional men's wear with 20 years experience.",
  },
  {
    name: "Chioma Okonkwo",
    role: "Design Specialist",
    image: "/nigerian-woman-professional-portrait.png",
    bio: "Specializes in Ankara and contemporary Nigerian fashion designs.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold text-balance">
                About <span className="text-primary">Olalekan Award</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
                Celebrating Nigerian heritage through exceptional craftsmanship and timeless designs since 2010.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold">
                  Our <span className="text-secondary">Story</span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2010, Olalekan Award began with a simple vision: to preserve and celebrate Nigerian
                    cultural heritage through exceptional traditional wear. What started as a small tailoring shop has
                    grown into one of Nigeria's most trusted names in native fashion.
                  </p>
                  <p>
                    Our founder, Olalekan Award, learned the art of traditional tailoring from his grandfather, a master
                    craftsman who served royal families. This rich heritage of excellence continues to inspire every
                    piece we create today.
                  </p>
                  <p>
                    We believe that traditional wear should not only honor our past but also embrace the future. That's
                    why we blend time-honored techniques with contemporary designs, creating pieces that are both
                    authentic and modern.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] rounded-lg overflow-hidden border-4 border-primary/20">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ola1-CE5gU7SLaoMAQuR0a63qejzvcQ3Ng0.jpg"
                    alt="Olalekan Award"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our <span className="text-primary">Values</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">The principles that guide everything we do</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="border-2 border-border hover:border-primary/50 transition-all duration-300 bg-card"
                >
                  <CardContent className="p-6 space-y-4 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                      <value.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Meet Our <span className="text-secondary">Team</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The talented individuals behind every masterpiece
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card
                  key={index}
                  className="group overflow-hidden border-2 border-border hover:border-secondary/50 transition-all duration-300 bg-card"
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden aspect-[4/5]">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 space-y-2">
                      <h3 className="text-xl font-bold">{member.name}</h3>
                      <div className="text-sm text-secondary font-semibold">{member.role}</div>
                      <p className="text-sm text-muted-foreground">{member.bio}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center space-y-2">
                <div className="text-5xl md:text-6xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-5xl md:text-6xl font-bold text-secondary">10K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-5xl md:text-6xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Unique Designs</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-5xl md:text-6xl font-bold text-secondary">50+</div>
                <div className="text-sm text-muted-foreground">Master Artisans</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
