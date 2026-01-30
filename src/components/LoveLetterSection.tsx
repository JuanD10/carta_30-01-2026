import { Heart, Stars } from "lucide-react";

const LoveLetterSection = () => {
  return (
    <section id="carta" className="py-24 px-4 romantic-gradient-bg relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 animate-float-heart">
          <Heart className="w-12 h-12 text-primary fill-current" />
        </div>
        <div className="absolute bottom-20 right-10 animate-float-heart" style={{ animationDelay: "1s" }}>
          <Heart className="w-16 h-16 text-primary fill-current" />
        </div>
      </div>

      <div className="container max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="inline-flex items-center gap-3 text-primary text-sm font-bold tracking-[0.2em] uppercase bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-primary/20 shadow-sm">
            <Heart className="w-4 h-4 fill-current" />
            Carta para mi Princesa
            <Heart className="w-4 h-4 fill-current" />
          </span>
        </div>

        <div className="relative">
          {/* Paper Effect Decorative Background */}
          <div className="absolute -inset-4 bg-white/40 rounded-[2.5rem] rotate-1 blur-sm -z-10" />
          <div className="absolute -inset-4 bg-primary/5 rounded-[2.5rem] -rotate-1 -z-10" />

          <div className="romantic-card p-10 md:p-16 animate-fade-in-scale relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] bg-repeat shadow-[0_20px_50px_rgba(255,105,180,0.15)] border-primary/10">
            {/* Wax seal effect */}
            <div className="absolute top-6 right-6 md:top-10 md:right-10 w-16 h-16 bg-primary rounded-full shadow-lg flex items-center justify-center border-4 border-white/20 rotate-12 group transition-transform hover:scale-110">
              <Heart className="text-white w-8 h-8 fill-current" />
            </div>

            <div className="prose prose-lg max-w-none text-foreground leading-relaxed">
              <h2 className="font-display text-3xl text-primary/80 italic mb-8 border-b border-primary/20 pb-4">
                Mi niña hermosa...
              </h2>

              <p className="font-body text-xl md:text-2xl leading-relaxed mb-8 first-letter:text-6xl first-letter:font-display first-letter:text-primary first-letter:mr-4 first-letter:float-left first-letter:leading-none text-slate-700">
                Bebé, me dolió muchísimo saber que te molestó ayer. Mi intención nunca fue herirte, pero entiendo que mis palabras estuvieron fuera de lugar. Me arrepiento profundamente de esa broma tonta y de cualquier sombra que haya podido poner en tus ojos.
              </p>

              <p className="font-body text-xl md:text-2xl leading-relaxed mb-8 text-slate-700">
                No quiero ser la causa de tu tristeza, porque mi mayor felicidad es verte sonreír, verte brillar y sentir esa paz que solo tú me transmites. Cada segundo que pasas mal por algo que hice, mi corazón se encoge un poquito más.
              </p>

              <p className="font-body text-xl md:text-2xl leading-relaxed mb-8 text-slate-700">
                Eres lo más valioso que tengo, mi refugio seguro y la luz que guía mis mejores días. Perdóname por no haber sido más cuidadoso con tus sentimientos, por no haber recordado en ese instante que para mí eres sagrada.
              </p>

              <p className="font-body text-xl md:text-2xl leading-relaxed mb-10 text-slate-700">
                Tú eres mi única princesa, y prometo esforzarme cada amanecer para ser la persona que te mereces. No quiero que nunca, ni por un segundo, dudes de cuánto te valoro, cuánto te respeto y cuánto significas en mi universo.
              </p>

              <div className="mt-12 pt-8 border-t border-primary/20">
                <p className="font-display text-2xl text-primary font-bold italic mb-2">
                  Te amo con toda mi alma, mi amor eterno.
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-12 h-[1px] bg-primary/40" />
                  <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-love" />
                  <span className="w-12 h-[1px] bg-primary/40" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Preview / Hint */}
        <div className="mt-16 text-center animate-fade-in-up stagger-4">
          <p className="text-primary/60 font-medium flex items-center justify-center gap-2">
            <Stars className="w-4 h-4" />
            Sigue bajando para ver nuestros momentos favoritos
            <Stars className="w-4 h-4" />
          </p>
        </div>
      </div>
    </section>
  );
};

export default LoveLetterSection;
