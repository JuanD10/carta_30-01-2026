import { Heart, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-new.jpg";

const HeroSection = () => {
  const scrollToLetter = () => {
    document.getElementById("carta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 hover:scale-105"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Dynamic Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10" />
      <div className="hero-overlay absolute inset-0 z-[11]" />
      
      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-2xl mx-auto">
        <div className="p-8 md:p-12 rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl animate-fade-in-up">
          <Heart className="w-14 h-14 text-primary mx-auto mb-6 animate-pulse-love fill-primary drop-shadow-[0_0_15px_rgba(255,105,180,0.8)]" />
          
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 glow-text leading-tight drop-shadow-lg">
            Perdón, mi princesa <span className="text-primary">❤️</span>
          </h1>
          
          <p className="font-body text-lg md:text-xl text-white/95 mb-10 leading-relaxed max-w-lg mx-auto font-medium">
            Abro mi corazón para decirte cuánto te amo y cuánto lo siento. 
            Cada palabra viene desde lo más profundo de mi alma, porque eres mi mayor tesoro.
          </p>
          
          <button
            onClick={scrollToLetter}
            className="love-button text-lg group bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(255,105,180,0.5)]"
          >
            <span className="flex items-center gap-3">
              Lee mi carta
              <Heart className="w-5 h-5 fill-current group-hover:animate-ping" />
            </span>
          </button>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={scrollToLetter}>
          <ChevronDown className="w-10 h-10 text-white/80" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
