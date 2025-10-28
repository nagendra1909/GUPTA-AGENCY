import { useState, useEffect } from "react";

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 90; // Height of sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      // Close mobile menu after navigation
      setIsMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "bike-rentals", "about", "destinations", "packages", "fleet", "contact"];
      const scrollPosition = window.scrollY + 150; // Offset for better detection

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="w-full h-[90px] flex items-center justify-between px-4 sm:px-8 lg:px-24 relative border-b-2 border-[hsl(var(--temple-gold))/0.3] bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Airavatam Elephant Logo */}
        <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
          <img 
            src="/airavatam-logo.png" 
            alt="Airavatam Travels" 
            width={56}
            height={56}
            loading="eager"
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <button 
            onClick={() => scrollToSection('home')}
            className="text-[hsl(var(--foreground))] font-['Playfair_Display'] text-lg sm:text-2xl font-bold block leading-tight hover:text-[hsl(var(--sacred-saffron))] transition-colors cursor-pointer"
          >
            Airavatam
          </button>
          <span className="text-[hsl(var(--sacred-saffron))] text-[10px] sm:text-xs font-['Lato'] tracking-wider">
            TRAVELS
          </span>
        </div>
      </div>

      <nav className="hidden lg:flex items-center gap-10 relative">
        <button
          onClick={() => scrollToSection('home')}
          className={`text-base font-['Lato'] font-medium relative group cursor-pointer transition-colors ${
            activeSection === 'home' 
              ? 'text-[hsl(var(--sacred-saffron))]' 
              : 'text-[hsl(var(--foreground))] hover:text-[hsl(var(--sacred-saffron))]'
          }`}
        >
          Home
          <div className={`absolute bottom-[-6px] left-0 w-full h-0.5 bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] transition-transform ${
            activeSection === 'home' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}></div>
        </button>
        
        <button
          onClick={() => scrollToSection('bike-rentals')}
          className={`text-base font-['Lato'] font-medium relative group cursor-pointer transition-colors ${
            activeSection === 'bike-rentals' 
              ? 'text-[hsl(var(--sacred-saffron))]' 
              : 'text-[hsl(var(--foreground))] hover:text-[hsl(var(--sacred-saffron))]'
          }`}
        >
          Bike Rentals
          <div className={`absolute bottom-[-6px] left-0 w-full h-0.5 bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] transition-transform ${
            activeSection === 'bike-rentals' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}></div>
        </button>
        
        <button 
          onClick={() => scrollToSection('about')}
          className={`text-base font-['Lato'] font-medium relative group cursor-pointer transition-colors ${
            activeSection === 'about' 
              ? 'text-[hsl(var(--sacred-saffron))]' 
              : 'text-[hsl(var(--foreground))] hover:text-[hsl(var(--sacred-saffron))]'
          }`}
        >
          About Us
          <div className={`absolute bottom-[-6px] left-0 w-full h-0.5 bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] transition-transform ${
            activeSection === 'about' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}></div>
        </button>
        
        <button
          onClick={() => scrollToSection('destinations')}
          className={`text-base font-['Lato'] font-medium relative group cursor-pointer transition-colors ${
            activeSection === 'destinations' 
              ? 'text-[hsl(var(--sacred-saffron))]' 
              : 'text-[hsl(var(--foreground))] hover:text-[hsl(var(--sacred-saffron))]'
          }`}
        >
          Destinations
          <div className={`absolute bottom-[-6px] left-0 w-full h-0.5 bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] transition-transform ${
            activeSection === 'destinations' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}></div>
        </button>
        
        <button 
          onClick={() => scrollToSection('packages')}
          className={`text-base font-['Lato'] font-medium relative group cursor-pointer transition-colors ${
            activeSection === 'packages' 
              ? 'text-[hsl(var(--sacred-saffron))]' 
              : 'text-[hsl(var(--foreground))] hover:text-[hsl(var(--sacred-saffron))]'
          }`}
        >
          Packages
          <div className={`absolute bottom-[-6px] left-0 w-full h-0.5 bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] transition-transform ${
            activeSection === 'packages' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}></div>
        </button>
        
        <button 
          onClick={() => scrollToSection('fleet')}
          className={`text-base font-['Lato'] font-medium relative group cursor-pointer transition-colors ${
            activeSection === 'fleet' 
              ? 'text-[hsl(var(--sacred-saffron))]' 
              : 'text-[hsl(var(--foreground))] hover:text-[hsl(var(--sacred-saffron))]'
          }`}
        >
          Car Fleet
          <div className={`absolute bottom-[-6px] left-0 w-full h-0.5 bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] transition-transform ${
            activeSection === 'fleet' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}></div>
        </button>
      </nav>

      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden p-2 rounded-lg hover:bg-[hsl(var(--sacred-saffron))/10] transition-colors"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? (
          <svg className="w-6 h-6 text-[hsl(var(--sacred-saffron))]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-[hsl(var(--sacred-saffron))]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-[90px] left-0 right-0 bg-white/95 backdrop-blur-md shadow-2xl border-b-2 border-[hsl(var(--temple-gold))/0.3]">
          <nav className="flex flex-col p-4 space-y-1">
            <button
              onClick={() => scrollToSection('home')}
              className={`text-left px-4 py-3 rounded-lg font-['Lato'] font-medium transition-all ${
                activeSection === 'home' 
                  ? 'bg-[hsl(var(--sacred-saffron))/10] text-[hsl(var(--sacred-saffron))]' 
                  : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--sacred-saffron))/5]'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('bike-rentals')}
              className={`text-left px-4 py-3 rounded-lg font-['Lato'] font-medium transition-all ${
                activeSection === 'bike-rentals' 
                  ? 'bg-[hsl(var(--sacred-saffron))/10] text-[hsl(var(--sacred-saffron))]' 
                  : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--sacred-saffron))/5]'
              }`}
            >
              🏍️ Bike Rentals
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className={`text-left px-4 py-3 rounded-lg font-['Lato'] font-medium transition-all ${
                activeSection === 'about' 
                  ? 'bg-[hsl(var(--sacred-saffron))/10] text-[hsl(var(--sacred-saffron))]' 
                  : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--sacred-saffron))/5]'
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('destinations')}
              className={`text-left px-4 py-3 rounded-lg font-['Lato'] font-medium transition-all ${
                activeSection === 'destinations' 
                  ? 'bg-[hsl(var(--sacred-saffron))/10] text-[hsl(var(--sacred-saffron))]' 
                  : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--sacred-saffron))/5]'
              }`}
            >
              Destinations
            </button>
            <button 
              onClick={() => scrollToSection('packages')}
              className={`text-left px-4 py-3 rounded-lg font-['Lato'] font-medium transition-all ${
                activeSection === 'packages' 
                  ? 'bg-[hsl(var(--sacred-saffron))/10] text-[hsl(var(--sacred-saffron))]' 
                  : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--sacred-saffron))/5]'
              }`}
            >
              Packages
            </button>
            <button 
              onClick={() => scrollToSection('fleet')}
              className={`text-left px-4 py-3 rounded-lg font-['Lato'] font-medium transition-all ${
                activeSection === 'fleet' 
                  ? 'bg-[hsl(var(--sacred-saffron))/10] text-[hsl(var(--sacred-saffron))]' 
                  : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--sacred-saffron))/5]'
              }`}
            >
              Car Fleet
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
