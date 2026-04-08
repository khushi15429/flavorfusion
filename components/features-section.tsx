import { Utensils, Clock, Shield, Truck } from "lucide-react"

const features = [
  {
    icon: Utensils,
    title: "Fresh Ingredients",
    description: "We use only the freshest, locally-sourced ingredients in all our dishes",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Get your food delivered hot and fresh in 30 minutes or less",
  },
  {
    icon: Shield,
    title: "Quality Assured",
    description: "Every dish is prepared with the highest quality standards",
  },
  {
    icon: Truck,
    title: "Easy Ordering",
    description: "Simple ordering process with real-time tracking for your order",
  },
]

export function FeaturesSection() {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/6 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/6 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-12 text-center animate-fade-in-up">
          <span className="text-sm font-semibold uppercase tracking-wider gradient-text">
            Why Choose Us
          </span>
          <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">
            The FlavorFusion Difference
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 stagger-children">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-3xl glass-card p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-md group-hover:shadow-primary/25">
                <feature.icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
