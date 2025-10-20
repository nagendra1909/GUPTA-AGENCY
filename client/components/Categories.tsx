import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const categories = [
  {
    name: "Tirupati Temples",
    description: "Lord Venkateswara & nearby shrines",
    icon: "🛕",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=340&h=240&fit=crop",
  },
  {
    name: "Srikalahasti",
    description: "Rahu-Ketu temple tours",
    icon: "🕉️",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=340&h=240&fit=crop",
  },
  {
    name: "Kanipakam",
    description: "Vinayaka darshan packages",
    icon: "🐘",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=940&h=480&fit=crop",
  },
  {
    name: "Talakona Falls",
    description: "Waterfall & temple trek",
    icon: "💧",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=340&h=240&fit=crop",
  },
  {
    name: "Horsley Hills",
    description: "Hill station getaway",
    icon: "⛰️",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=340&h=240&fit=crop",
  },
  {
    name: "Chandragiri Fort",
    description: "Historical heritage site",
    icon: "🏰",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=340&h=240&fit=crop",
  },
  {
    name: "Nagalapuram Falls",
    description: "Trekking & waterfalls",
    icon: "🏞️",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=340&h=240&fit=crop",
  },
  {
    name: "Sri Venkateswara Zoo",
    description: "Wildlife & nature park",
    icon: "🦁",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=340&h=240&fit=crop",
  },
  {
    name: "Papavinasanam",
    description: "Sacred waterfall temple",
    icon: "🙏",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=340&h=240&fit=crop",
  },
  {
    name: "Akasa Ganga",
    description: "Mountain spring trek",
    icon: "⛲",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=340&h=240&fit=crop",
  },
];

export default function Categories() {
  return (
    <section className="w-full px-8 lg:px-24 py-24 bg-gradient-to-b from-[hsl(var(--background))] via-white to-[hsl(var(--temple-gold))/5] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-gradient-to-br from-[hsl(var(--temple-gold))/15] to-transparent rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-10 w-[350px] h-[350px] bg-gradient-to-tr from-[hsl(var(--sacred-saffron))/10] to-transparent rounded-full blur-3xl -z-10"></div>
      
      <div className="flex flex-col lg:flex-row items-start justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[hsl(var(--temple-gold))/15] to-[hsl(var(--sacred-saffron))/10] mb-6 border border-[hsl(var(--temple-gold))/30] hover:scale-105 transition-transform duration-300">
            <span className="text-2xl">📍</span>
            <span className="text-[hsl(var(--temple-gold))] font-['Lato'] font-bold text-sm tracking-widest">
              TOUR PACKAGES
            </span>
          </div>
          <h2 className="text-[hsl(var(--foreground))] font-['Playfair_Display'] text-4xl lg:text-6xl font-bold leading-tight mb-6">
            Tirupati Region
            <br />
            <span className="bg-gradient-to-r from-[hsl(var(--temple-gold))] via-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] bg-clip-text text-transparent">
              Tour Packages
            </span>
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] font-['Lato'] text-lg leading-relaxed">
            Explore <span className="text-[hsl(var(--temple-gold))] font-bold">sacred temples</span>, scenic waterfalls, historic forts, and natural wonders around Tirupati with our curated packages
          </p>
        </div>

        {/* Stats cards */}
        <div className="flex gap-4">
          <div className="group px-6 py-4 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-[hsl(var(--temple-gold))/20 hover:border-[hsl(var(--temple-gold))]">
            <div className="text-[hsl(var(--temple-gold))] font-['Playfair_Display'] text-4xl font-bold mb-1 group-hover:scale-110 transition-transform">
              10+
            </div>
            <div className="text-[hsl(var(--muted-foreground))] font-['Lato'] text-sm font-semibold">
              Destinations
            </div>
          </div>
          <div className="group px-6 py-4 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-[hsl(var(--sacred-saffron))/20 hover:border-[hsl(var(--sacred-saffron))]">
            <div className="text-[hsl(var(--sacred-saffron))] font-['Playfair_Display'] text-4xl font-bold mb-1 group-hover:scale-110 transition-transform">
              24/7
            </div>
            <div className="text-[hsl(var(--muted-foreground))] font-['Lato'] text-sm font-semibold">
              Support
            </div>
          </div>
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
          {categories.map((category, index) => (
            <CarouselItem key={index} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5">
              <div className="group flex flex-col items-center cursor-pointer">
                <div className="relative w-full aspect-[3/4] rounded-[3rem] overflow-hidden mb-5 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 border-2 border-transparent hover:border-[hsl(var(--temple-gold))]">
                  {/* Decorative glow effect */}
                  <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-[hsl(var(--temple-gold))]/30 via-transparent to-[hsl(var(--sacred-saffron))]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl scale-110"></div>
                  
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  {/* Icon badge with animation */}
                  <div className="absolute top-5 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-white to-[hsl(var(--temple-gold))/20] backdrop-blur-md flex items-center justify-center shadow-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 border-2 border-white/50">
                    <span className="text-3xl animate-pulse">{category.icon}</span>
                  </div>
                  
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--temple-gold))]/0 via-[hsl(var(--sacred-saffron))]/0 to-[hsl(var(--temple-gold))]/0 group-hover:from-[hsl(var(--temple-gold))]/40 group-hover:via-[hsl(var(--sacred-saffron))]/20 group-hover:to-transparent transition-all duration-500"></div>
                  
                  {/* Description with slide-up animation */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-xl">
                      <p className="text-[hsl(var(--foreground))] text-sm font-['Lato'] font-bold mb-1">
                        {category.description}
                      </p>
                      <button className="text-[hsl(var(--temple-gold))] text-xs font-['Lato'] font-bold hover:text-[hsl(var(--sacred-saffron))] transition-colors inline-flex items-center gap-1">
                        Explore Now
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Decorative corner elements */}
                  <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-white/30 rounded-br-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                <div className="text-center">
                  <span className="text-[hsl(var(--foreground))] font-['Playfair_Display'] text-xl font-bold group-hover:text-[hsl(var(--temple-gold))] transition-colors duration-300 block">
                    {category.name}
                  </span>
                  {/* Rating stars */}
                  <div className="flex items-center justify-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-[hsl(var(--temple-gold))]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden lg:flex -left-6 w-16 h-16 border-2 border-[hsl(var(--temple-gold))] hover:bg-[hsl(var(--temple-gold))] hover:text-white hover:scale-110 transition-all duration-300 shadow-lg" />
        <CarouselNext className="hidden lg:flex -right-6 w-16 h-16 bg-gradient-to-r from-[hsl(var(--temple-gold))] to-[hsl(var(--sacred-saffron))] border-0 hover:shadow-2xl hover:scale-110 transition-all duration-300" />
      </Carousel>
    </section>
  );
}
