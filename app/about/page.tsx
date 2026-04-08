import Image from "next/image"
import { Award, Users, Utensils, Heart } from "lucide-react"

const stats = [
  { icon: Utensils, value: "50+", label: "Menu Items" },
  { icon: Users, value: "10K+", label: "Happy Customers" },
  { icon: Award, value: "15+", label: "Awards Won" },
  { icon: Heart, value: "99%", label: "Satisfaction Rate" },
]

const team = [
  
    {
    name: "Chef Marco Rossi",
    role: "Head Chef",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&h=300&fit=crop",
    description: "20+ years of culinary excellence",
  },
  
  
  {
    name: "David Park",
    role: "Pastry Chef",
    image: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=300&h=300&fit=crop",
    description: "Master of sweet creations",
  },
]

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Our Story
              </span>
              <h1 className="text-4xl font-bold leading-tight text-foreground md:text-5xl">
                Passionate About{" "}
                <span className="text-primary">Great Food</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Founded in 2015, TastyBites started with a simple mission: to bring 
                restaurant-quality food to your doorstep. What began as a small 
                kitchen with big dreams has grown into a beloved food destination 
                serving thousands of happy customers every day.
              </p>
              <p className="text-muted-foreground">
                We believe that great food has the power to bring people together, 
                create memories, and brighten even the most ordinary day. Every dish 
                we prepare is crafted with love, using only the finest ingredients 
                sourced from local suppliers who share our commitment to quality.
              </p>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&h=500&fit=crop"
                    alt="Restaurant kitchen"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=500&fit=crop"
                    alt="Restaurant dining"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our Mission
            </span>
            <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">
              Delivering Happiness, One Meal at a Time
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              At TastyBites, we are committed to creating exceptional dining experiences 
              that go beyond just food. We strive to make every order special, from the 
              moment you browse our menu to the last bite of your meal. Our dedication 
              to quality, freshness, and customer satisfaction drives everything we do.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Meet the Team
            </span>
            <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">
              The Culinary Masters
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Our talented team of chefs brings years of experience and passion to every dish
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {team.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-2xl bg-card shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-card-foreground">
                    {member.name}
                  </h3>
                  <p className="text-primary">{member.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-video overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=500&fit=crop"
                alt="Fresh ingredients"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Our Values
              </span>
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                What We Stand For
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Quality First</h3>
                    <p className="text-muted-foreground">
                      We never compromise on the quality of our ingredients or preparation
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Customer Happiness</h3>
                    <p className="text-muted-foreground">
                      Your satisfaction is our top priority in everything we do
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Sustainability</h3>
                    <p className="text-muted-foreground">
                      We are committed to eco-friendly practices and local sourcing
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
