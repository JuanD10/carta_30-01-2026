import { Heart } from "lucide-react";

const LoveLetterSection = () => {
  return (
    <section id="carta" className="py-20 px-4 romantic-gradient-bg">
      <div className="container max-w-2xl mx-auto">
        <div className="text-center mb-10 animate-fade-in-up">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-widest uppercase">
            <Heart className="w-4 h-4 fill-current" />
            Desde mi alma
            <Heart className="w-4 h-4 fill-current" />
          </span>
        </div>
        
        <div className="romantic-card p-8 md:p-12 animate-fade-in-scale">
          <div className="prose prose-lg max-w-none text-foreground">
            <p className="font-body text-lg md:text-xl leading-relaxed mb-6 first-letter:text-5xl first-letter:font-display first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-1">
              Bebé, me dolió muchísimo saber que te molestó ayer. Mi intención nunca fue herirte, pero entiendo que mis palabras estuvieron fuera de lugar. Me arrepiento profundamente de esa broma tonta.
            </p>
            
            <p className="font-body text-lg md:text-xl leading-relaxed mb-6">
              No quiero ser la causa de tu tristeza, porque mi mayor felicidad es verte sonreír y sentir que estás tranquila a mi lado. Cada momento que pasas mal por algo que hice, me duele el doble.
            </p>
            
            <p className="font-body text-lg md:text-xl leading-relaxed mb-6">
              Eres lo más valioso que tengo, mi refugio y mi luz. Perdóname por no haber sido más cuidadoso con tus sentimientos. Te amo más de lo que las palabras pueden expresar.
            </p>
            
            <p className="font-body text-lg md:text-xl leading-relaxed mb-6">
              Tú eres mi princesa, mi bebé, y prometo trabajar cada día para ser mejor persona para ti. No quiero que nunca dudes de cuánto te valoro y cuánto significas en mi vida.
            </p>
            
            <p className="font-body text-lg md:text-xl leading-relaxed mb-8 text-primary font-medium italic">
              Eres lo más importante en mi vida, y quiero demostrártelo con acciones, no solo con palabras. Te amo con todo mi corazón.
            </p>
          </div>
          
          {/* Decorative elements */}
          <div className="flex justify-center gap-2 mt-8">
            <Heart className="w-5 h-5 text-primary/40 fill-current animate-pulse-love" />
            <Heart className="w-6 h-6 text-primary/60 fill-current animate-pulse-love" style={{ animationDelay: "0.2s" }} />
            <Heart className="w-5 h-5 text-primary/40 fill-current animate-pulse-love" style={{ animationDelay: "0.4s" }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetterSection;
