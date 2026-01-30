import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

const FinalMessage = () => {
  const [showResponse, setShowResponse] = useState(false);

  const handleForgiveness = () => {
    setShowResponse(true);
  };

  return (
    <section className="py-24 px-4 romantic-gradient-bg relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(6)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-primary fill-current animate-float-heart"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 2) * 40}%`,
              width: `${30 + i * 5}px`,
              height: `${30 + i * 5}px`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="container max-w-2xl mx-auto relative z-10">
        {!showResponse ? (
          <div className="text-center animate-fade-in-up">
            <Sparkles className="w-10 h-10 text-gold-warm mx-auto mb-6" />
            
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              "Eres mi vida entera.<br />
              <span className="text-primary">¿Empezamos de nuevo?</span>"
            </h2>
            
            <div className="romantic-card p-8 mb-10 inline-block">
              <p className="font-body text-muted-foreground text-sm tracking-widest uppercase mb-2">
                Para siempre tuyo
              </p>
              <p className="font-display text-3xl md:text-4xl text-foreground italic">
                Juan <Heart className="inline w-7 h-7 text-primary fill-current" />
              </p>
            </div>
            
            <div>
              <button
                onClick={handleForgiveness}
                className="love-button text-xl px-12 py-5 animate-pulse-love"
              >
                <span className="flex items-center gap-3">
                  ¿Me perdonas?
                  <Heart className="w-6 h-6 fill-current" />
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center animate-fade-in-scale">
            <div className="mb-8">
              {[...Array(5)].map((_, i) => (
                <Heart
                  key={i}
                  className="inline-block text-primary fill-current mx-1 animate-pulse-love"
                  style={{
                    width: `${30 + Math.abs(2 - i) * 10}px`,
                    height: `${30 + Math.abs(2 - i) * 10}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
            
            <h2 className="font-display text-4xl md:text-6xl font-bold text-primary mb-6 glow-text">
              ¡Gracias, mi amor! 💕
            </h2>
            
            <p className="font-body text-xl md:text-2xl text-foreground mb-8 leading-relaxed max-w-lg mx-auto">
              Prometo amarte mejor cada día. Eres todo para mí, mi princesa hermosa.
            </p>
            
            <div className="romantic-card p-6 inline-block">
              <p className="font-display text-2xl text-foreground italic">
                Te amo infinitamente ∞
              </p>
            </div>
            
            <div className="mt-12 flex justify-center gap-2">
              {[...Array(7)].map((_, i) => (
                <Heart
                  key={i}
                  className="text-primary/60 fill-current animate-float-heart"
                  style={{
                    width: `${16 + i * 2}px`,
                    height: `${16 + i * 2}px`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FinalMessage;
