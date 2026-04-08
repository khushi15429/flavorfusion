import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Clock, Star, Truck } from "lucide-react"
import { Button } from "./ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden gradient-hero min-h-[90vh] flex items-center">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/8 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/6 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 py-16 lg:px-8 lg:py-24 relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-primary">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span>Rated 4.9 by 10,000+ customers</span>
            </div>
            
            <h1 className="text-balance text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              Delicious Food,{" "}
              <span className="gradient-text">Delivered</span> to Your Door
            </h1>
            
            <p className="max-w-lg text-pretty text-lg text-muted-foreground">
              Experience the finest cuisine from top restaurants. Fresh ingredients, 
              amazing taste, and lightning-fast delivery right to your doorstep.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="group bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5">
                <Link href="/menu">
                  Order Now
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary/20 bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:border-primary/30">
                <Link href="/menu">
                  View Menu
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4 stagger-children">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl glass-card">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">30 mins</p>
                  <p className="text-sm text-muted-foreground">Fast Delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl glass-card">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Free Shipping</p>
                  <p className="text-sm text-muted-foreground">On orders $30+</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative mx-auto aspect-square max-w-lg">
              {/* Background decoration */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/15 via-accent/8 to-transparent" />
              
              {/* Main image */}
              <div className="absolute inset-4 overflow-hidden rounded-full glass-card">
                <Image
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=600&fit=crop"
                  alt="Delicious food platter"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating cards */}
              <div className="absolute -left-4 top-1/4 rounded-2xl glass-card p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                    <Image
                      src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop"
                      alt="Burger"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Cheeseburger</p>
                    <p className="text-sm gradient-text font-semibold">$12.99</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/4 rounded-2xl glass-card p-4 animate-float-delayed">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                    <Image
                      src="https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=100&h=100&fit=crop"
                      alt="Pizza"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Margherita</p>
                    <p className="text-sm gradient-text font-semibold">$14.99</p>
                  </div>
                </div>
              </div>

              {/* Rating badge */}
              <div className="absolute -right-2 top-8 rounded-xl glass-card px-4 py-2 animate-float">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <span className="font-bold text-foreground">4.9</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
