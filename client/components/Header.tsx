import { useState, useEffect } from "react";

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");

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
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "destinations", "packages", "fleet", "contact"];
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
    <header className="w-full h-[90px] flex items-center justify-between px-8 lg:px-24 relative border-b-2 border-[hsl(var(--temple-gold))/0.3] bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex items-center gap-3">
        {/* Om symbol or Gopuram icon */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] flex items-center justify-center shadow-lg">
          <span className="text-white text-2xl font-bold">ॐ</span>
        </div>
        <div>
          <button 
            onClick={() => scrollToSection('home')}
            className="text-[hsl(var(--foreground))] font-['Playfair_Display'] text-2xl font-bold block leading-tight hover:text-[hsl(var(--sacred-saffron))] transition-colors cursor-pointer"
          >
            Sri Ishanka Travels
          </button>
          <span className="text-[hsl(var(--sacred-saffron))] text-xs font-['Lato'] tracking-wider">
            TIRUPATI TEMPLE TOURS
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
          Darshan Packages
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
          Our Fleet
          <div className={`absolute bottom-[-6px] left-0 w-full h-0.5 bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] transition-transform ${
            activeSection === 'fleet' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}></div>
        </button>
      </nav>

      <button 
        onClick={() => scrollToSection('contact')}
        className="px-8 py-3 rounded-full bg-gradient-to-r from-[hsl(var(--sacred-saffron))] to-[hsl(var(--kumkum-red))] text-white font-['Lato'] font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all flex items-center gap-2"
      >
        <span>Book Darshan</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-pulse"
        >
          <path
            d="M9 18l6-6-6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </header>
  );
}
