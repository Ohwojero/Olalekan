export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <div className="text-center space-y-3">
            <div className="text-5xl md:text-6xl font-bold text-primary">500+</div>
            <div className="text-lg text-muted-foreground">Premium Designs</div>
            <p className="text-sm text-muted-foreground/70">Carefully curated collection of authentic Nigerian wear</p>
          </div>
          <div className="text-center space-y-3">
            <div className="text-5xl md:text-6xl font-bold text-secondary">10K+</div>
            <div className="text-lg text-muted-foreground">Happy Customers</div>
            <p className="text-sm text-muted-foreground/70">Trusted by thousands across Nigeria and beyond</p>
          </div>
          <div className="text-center space-y-3">
            <div className="text-5xl md:text-6xl font-bold text-primary">15+</div>
            <div className="text-lg text-muted-foreground">Years Experience</div>
            <p className="text-sm text-muted-foreground/70">Decades of expertise in traditional fashion</p>
          </div>
        </div>
      </div>
    </section>
  )
}
