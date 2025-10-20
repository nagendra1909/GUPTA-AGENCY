import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const destinations = [
  {
    title: "Sri Venkateswara Temple",
    subtitle: "Divine Darshan & Prasadam",
    price: "₹2,500",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=724&h=480&fit=crop",
    featured: true,
    description: "Experience the divine presence of Lord Balaji at Tirumala",
    duration: "1 Day",
  },
  {
    title: "Srikalahasti Temple",
    subtitle: "Rahu-Ketu Pooja Special",
    price: "₹2,800",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=724&h=480&fit=crop",
    description: "Famous temple for Rahu-Ketu dosham removal, 36 km from Tirupati",
    duration: "Half Day",
  },
  {
    title: "Kanipakam Vinayaka",
    subtitle: "Swayambhu Ganesha Temple",
    price: "₹2,200",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=724&h=480&fit=crop",
    description: "Self-manifested Vinayaka idol, 70 km from Tirupati",
    duration: "Half Day",
  },
  {
    title: "Chandragiri Fort",
    subtitle: "Historical Heritage Site",
    price: "₹1,800",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=724&h=480&fit=crop",
    description: "11th-century fort with palaces, just 15 km from Tirupati",
    duration: "Half Day",
  },
  {
    title: "Talakona Waterfalls",
    subtitle: "Highest Waterfall in AP",
    price: "₹3,200",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=724&h=480&fit=crop",
    featured: true,
    description: "270 feet waterfall in Sri Venkateswara National Park, 50 km away",
    duration: "1 Day",
  },
  {
    title: "Srinivasam Mangapuram",
    subtitle: "Ancient Vishnu Temple",
    price: "₹2,000",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=724&h=480&fit=crop",
    description: "Lord Venkateswara temple where He got ready for marriage, 12 km away",
    duration: "Half Day",
  },
  {
    title: "Horsley Hills",
    subtitle: "Hill Station Retreat",
    price: "₹4,500",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=724&h=480&fit=crop",
    description: "Scenic hill station at 4,312 feet, 144 km from Tirupati",
    duration: "1 Day",
  },
  {
    title: "Sri Venkateswara Zoo",
    subtitle: "Wildlife & Nature Park",
    price: "₹1,500",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=724&h=480&fit=crop",
    description: "One of the best zoos in South India, within Tirupati city",
    duration: "Half Day",
  },
];

export default function PopularDestinations() {
  return (
    <section className="w-full px-8 lg:px-24 py-20 bg-gradient-to-b from-white to-[hsl(var(--background))]">
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-block px-4 py-2 rounded-full bg-[hsl(var(--sacred-saffron))/10] mb-4">
            <span className="text-[hsl(var(--sacred-saffron))] font-['Lato'] font-semibold text-sm tracking-wide">
              SACRED DESTINATIONS
            </span>
          </div>
          <h2 className="text-[hsl(var(--foreground))] font-['Playfair_Display'] text-4xl lg:text-5xl font-bold leading-tight">
            Tirupati Region
            <br />
            <span className="text-gradient">Sacred Destinations</span>
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] font-['Lato'] text-lg mt-4 max-w-xl">
            Explore divine temples, historic forts, scenic waterfalls, and natural wonders in and around Tirupati
          </p>
        </div>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {destinations.map((destination, index) => (
            <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-[hsl(var(--sacred-saffron))]">
                {/* Featured badge */}
                {destination.featured && (
                  <div className="absolute top-4 right-4 z-10 px-4 py-2 rounded-full bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] text-white text-xs font-bold shadow-lg">
                    ⭐ MOST POPULAR
                  </div>
                )}

                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Duration badge */}
                  <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm flex items-center gap-2">
                    <svg className="w-4 h-4 text-[hsl(var(--sacred-saffron))]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-semibold text-[hsl(var(--foreground))] font-['Lato']">
                      {destination.duration}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-[hsl(var(--foreground))] font-['Playfair_Display'] text-2xl font-bold mb-2">
                    {destination.title}
                  </h3>
                  <p className="text-[hsl(var(--sacred-saffron))] font-['Lato'] text-sm font-semibold mb-2">
                    {destination.subtitle}
                  </p>
                  <p className="text-[hsl(var(--muted-foreground))] font-['Lato'] text-sm mb-6">
                    {destination.description}
                  </p>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-[hsl(var(--border))]">
                    <div>
                      <span className="text-[hsl(var(--foreground))] font-['Playfair_Display'] text-3xl font-bold">
                        {destination.price}
                      </span>
                      <span className="text-[hsl(var(--muted-foreground))] font-['Lato'] text-sm"> /person</span>
                    </div>
                    <button className={`px-6 py-2.5 rounded-full font-['Lato'] font-bold text-sm transition-all ${
                      destination.featured
                        ? "bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] text-white shadow-md hover:shadow-lg"
                        : "border-2 border-[hsl(var(--sacred-saffron))] text-[hsl(var(--sacred-saffron))] hover:bg-[hsl(var(--sacred-saffron))] hover:text-white"
                    }`}>
                      Book Now
                    </button>
                  </div>

                  {/* Facilities icons */}
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-[hsl(var(--border))]">
                    <div className="flex items-center gap-1 text-[hsl(var(--muted-foreground))] text-xs font-['Lato']">
                      <span>🚗</span> Transport
                    </div>
                    <div className="flex items-center gap-1 text-[hsl(var(--muted-foreground))] text-xs font-['Lato']">
                      <span>👤</span> Guide
                    </div>
                    <div className="flex items-center gap-1 text-[hsl(var(--muted-foreground))] text-xs font-['Lato']">
                      <span>🙏</span> Prasadam
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden lg:flex -left-6 w-14 h-14 border-2 border-[hsl(var(--sacred-saffron))] hover:bg-[hsl(var(--sacred-saffron))] hover:text-white" />
        <CarouselNext className="hidden lg:flex -right-6 w-14 h-14 bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] border-0 hover:shadow-xl" />
      </Carousel>
    </section>
  );
}
