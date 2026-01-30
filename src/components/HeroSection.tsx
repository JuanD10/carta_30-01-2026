import { Heart, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-princesa.jpeg";

const HeroSection = () => {
  const scrollToLetter = () => {
    document.getElementById("carta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Overlay */}
      <div className="hero-overlay absolute inset-0" />
      
      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-2xl mx-auto">
        <div className="animate-fade-in-up">
          <Heart className="w-12 h-12 text-primary mx-auto mb-6 animate-pulse-love fill-primary" />
          
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 glow-text leading-tight">
            Perdón, mi princesa <span className="text-primary">❤️</span>
          </h1>
          
          <p className="font-body text-lg md:text-xl text-white/90 mb-10 leading-relaxed max-w-lg mx-auto">
            Abro mi corazón para decirte cuánto te amo y cuánto lo siento. 
            Cada palabra viene desde lo más profundo de mi alma.
          </p>
          
          <button
            onClick={scrollToLetter}
            className="love-button text-lg group"
          >
            <span className="flex items-center gap-2">
              Lee mi carta
              <Heart className="w-5 h-5 fill-current group-hover:animate-pulse-love" />
            </span>
          </button>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/70" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
