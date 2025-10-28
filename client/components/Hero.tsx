import { useToast } from "@/hooks/use-toast";

export default function Hero() {
  const { toast } = useToast();

  const handlePhoneClick = () => {
    toast({
      title: "📞 Call Us Now",
      description: (
        <div className="mt-2 space-y-2">
          <p className="font-semibold text-[hsl(var(--sacred-saffron))]">
            +91 98765 43210
          </p>
          <p className="text-sm">
            We're available 24/7 to assist you
          </p>
          <p className="text-xs text-[hsl(var(--muted-foreground))]">
            Talk to our travel experts and book your Tirupati darshan today!
          </p>
        </div>
      ),
      duration: 5000,
    });
  };

  return (
    <section className="w-full px-4 sm:px-8 lg:px-24 pt-8 sm:pt-16 pb-12 sm:pb-20 relative overflow-hidden bg-gradient-to-br from-[hsl(var(--background))] via-white to-[hsl(var(--sandalwood))/30]">
      {/* Decorative mandala pattern background */}
      <div className="absolute top-0 right-0 w-48 h-48 sm:w-96 sm:h-96 opacity-5">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="80" fill="none" stroke="hsl(var(--sacred-saffron))" strokeWidth="2"/>
          <circle cx="100" cy="100" r="60" fill="none" stroke="hsl(var(--kumkum-red))" strokeWidth="2"/>
          <circle cx="100" cy="100" r="40" fill="none" stroke="hsl(var(--temple-gold))" strokeWidth="2"/>
        </svg>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 relative z-10">
        <div className="flex-1 max-w-2xl w-full">
          {/* Sacred badge */}
          <div
            className="relative inline-flex items-center gap-3 px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[hsl(var(--sacred-saffron))/10] to-[hsl(var(--kumkum-red))/10] border border-[hsl(var(--sacred-saffron))/30] mb-4 sm:mb-6 shadow-sm hover:shadow-md transition-shadow"
            role="status"
            aria-label="Trusted travel partner"
            title="Trusted travel partner — verified"
          >
            <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[hsl(var(--sacred-saffron))] flex-shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--sacred-saffron))] opacity-30 animate-ping"></span>
              <svg className="relative w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0">
              <span className="text-[hsl(var(--sacred-saffron))] font-['Lato'] font-semibold text-xs sm:text-sm tracking-wide">
                TRUSTED TRAVEL PARTNER
              </span>
              {/* <span className="hidden sm:inline ml-2 text-[hsl(var(--muted-foreground))] text-xs font-['Lato']">
                Verified • 15+ yrs
              </span> */}
            </div>
          </div>

          <h1 className="font-['Playfair_Display'] text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight text-[hsl(var(--foreground))] mb-4 sm:mb-6">
            Travel with{" "}
            <span className="text-gradient">Airavatam Travels</span>
          </h1>
          
          <p className="text-[hsl(var(--muted-foreground))] text-base sm:text-lg lg:text-xl leading-relaxed mb-6 sm:mb-8 font-['Lato']">
            Your reliable transportation partner for all journeys. From temple tours to outstation trips, 
            we provide comfortable vehicles with professional drivers for safe and memorable travels.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 sm:gap-8 mb-6 sm:mb-10 justify-center lg:justify-start">
            <div className="text-center">
              <div className="text-3xl font-bold text-[hsl(var(--sacred-saffron))] font-['Playfair_Display']">
                10K+
              </div>
              <div className="text-sm text-[hsl(var(--muted-foreground))] font-['Lato']">
                Happy Customers
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[hsl(var(--sacred-saffron))] font-['Playfair_Display']">
                15+
              </div>
              <div className="text-sm text-[hsl(var(--muted-foreground))] font-['Lato']">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[hsl(var(--sacred-saffron))] font-['Playfair_Display']">
                50+
              </div>
              <div className="text-sm text-[hsl(var(--muted-foreground))] font-['Lato']">
                Vehicles
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-xl border-2 border-[hsl(var(--temple-gold))/30]">
            <h3 className="text-[hsl(var(--foreground))] font-['Playfair_Display'] text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
              <span className="text-2xl sm:text-3xl">✨</span>
              Why Choose Airavatam Travels?
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(var(--sacred-saffron))]/20 to-[hsl(var(--kumkum-red))]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">�</span>
                </div>
                <div>
                  <h4 className="font-['Lato'] font-bold text-[hsl(var(--foreground))] mb-1">
                    Premium Fleet
                  </h4>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] font-['Lato']">
                    Well-maintained AC vehicles with experienced drivers
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(var(--sacred-saffron))]/20 to-[hsl(var(--kumkum-red))]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🙏</span>
                </div>
                <div>
                  <h4 className="font-['Lato'] font-bold text-[hsl(var(--foreground))] mb-1">
                    Professional Service
                  </h4>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] font-['Lato']">
                    Courteous drivers with local knowledge and expertise
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(var(--sacred-saffron))]/20 to-[hsl(var(--kumkum-red))]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">💰</span>
                </div>
                <div>
                  <h4 className="font-['Lato'] font-bold text-[hsl(var(--foreground))] mb-1">
                    Best Prices
                  </h4>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] font-['Lato']">
                    Transparent pricing with no hidden charges
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(var(--sacred-saffron))]/20 to-[hsl(var(--kumkum-red))]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">⏰</span>
                </div>
                <div>
                  <h4 className="font-['Lato'] font-bold text-[hsl(var(--foreground))] mb-1">
                    24/7 Support
                  </h4>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] font-['Lato']">
                    Round-the-clock assistance for your journey
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <button className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] text-white font-['Lato'] font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
                <span>Book Your Ride Now</span>
                <span className="text-xl">→</span>
              </button>
              <button 
                onClick={handlePhoneClick}
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl border-2 border-[hsl(var(--sacred-saffron))] text-[hsl(var(--sacred-saffron))] font-['Lato'] font-bold text-base sm:text-lg hover:bg-[hsl(var(--sacred-saffron))] hover:text-white transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>📞</span>
                <span className="hidden sm:inline">Call: +91 98765 43210</span>
                <span className="sm:hidden">+91 98765 43210</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hero image section */}
        <div className="flex-1 relative w-full max-w-lg lg:block hidden">
          <div className="relative">
            {/* Decorative gold circle */}
            <div className="absolute -top-4 -right-4 w-full h-full rounded-[3rem] bg-gradient-to-br from-[hsl(var(--temple-gold))] to-[hsl(var(--sacred-saffron))] opacity-20 blur-2xl"></div>
            
            {/* Main image */}
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&h=700&fit=crop"
                alt="Tirupati Temple"
                width={600}
                height={700}
                loading="eager"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-xl border-l-4 border-[hsl(var(--sacred-saffron))]">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1564507592333-c60657eea523?w=100&h=100&fit=crop"
                      alt="Temple Icon"
                      width={100}
                      height={100}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-['Playfair_Display'] text-lg font-bold text-[hsl(var(--foreground))] mb-1">
                      Sri Venkateswara Temple
                    </h3>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] font-['Lato'] mb-2">
                      Tirumala, Tirupati
                    </p>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          className="w-4 h-4 fill-[hsl(var(--temple-gold))]"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                      <span className="ml-2 text-sm font-semibold text-[hsl(var(--foreground))] font-['Lato']">
                        5.0 Divine
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
