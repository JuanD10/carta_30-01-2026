import { Heart, Sparkles } from "lucide-react";

const reasons = [
  "Tu sonrisa que ilumina mis días más grises",
  "La bondad infinita que tienes en tu corazón",
  "Cómo me apoyas en cada paso que doy",
  "Tu inteligencia y la forma en que ves el mundo",
  "La paz que siento cuando estoy entre tus brazos",
  "Tus ojos hermosos cuando me miras con amor",
  "Tu valentía para enfrentar cualquier reto",
  "Simplemente el hecho de que existas en mi vida",
];

const LoveReasonsSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Lo que amo de ti <Sparkles className="inline w-8 h-8 text-gold-warm" />
          </h2>
          <p className="text-muted-foreground font-body">
            Cada razón es una estrella en mi cielo
          </p>
        </div>
        
        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`romantic-card p-5 flex items-start gap-4 opacity-0 animate-fade-in-up stagger-${index + 1}`}
              style={{ animationFillMode: "forwards" }}
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent flex items-center justify-center text-primary font-display font-bold text-sm">
                {index + 1}
              </span>
              <p className="font-body text-foreground text-lg leading-relaxed pt-1">
                {reason}
              </p>
              <Heart 
                className="flex-shrink-0 w-5 h-5 text-primary/60 fill-current ml-auto mt-1.5" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveReasonsSection;
