import Link from "next/link"
import Image from "next/image"

const categoryImages = [
  {
    id: "pizza",
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=300&fit=crop",
    count: 4,
  },
  {
    id: "burger",
    name: "Burgers",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=300&fit=crop",
    count: 4,
  },
  {
    id: "pasta",
    name: "Pasta",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=300&h=300&fit=crop",
    count: 4,
  },
  {
    id: "sushi",
    name: "Sushi",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=300&fit=crop",
    count: 4,
  },
  {
    id: "dessert",
    name: "Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300&h=300&fit=crop",
    count: 4,
  },
  {
    id: "drinks",
    name: "Drinks",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=300&fit=crop",
    count: 4,
  },
]

export function CategorySection() {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/20 to-transparent" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-10 text-center animate-fade-in-up">
          <span className="text-sm font-semibold uppercase tracking-wider gradient-text">
            Categories
          </span>
          <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">
            Browse by Category
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Explore our diverse menu categories and find your perfect meal
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-6 stagger-children">
          {categoryImages.map((category) => (
            <Link
              key={category.id}
              href={`/menu?category=${category.id}`}
              className="group overflow-hidden rounded-3xl glass-card p-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="relative mx-auto mb-4 aspect-square w-full max-w-[120px] overflow-hidden rounded-full ring-2 ring-primary/10 transition-all group-hover:ring-primary/40 group-hover:ring-4">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} items</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
