import { Heart, Sparkles, Star } from "lucide-react";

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
    <section className="py-24 px-4 bg-rose-50/30">
      <div className="container max-w-2xl mx-auto">
        <div className="text-center mb-16 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-primary opacity-20">
            <Heart className="w-24 h-24 fill-current blur-[1px]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 relative z-10">
            Lo que amo de ti <Sparkles className="inline w-10 h-10 text-primary animate-pulse" />
          </h2>
          <p className="text-muted-foreground font-body text-lg italic">
            "Cada razón es un latido de mi corazón..."
          </p>
        </div>

        <div className="grid gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`romantic-card p-6 flex items-start gap-4 opacity-0 animate-fade-in-up stagger-${index + 1} hover:scale-[1.02] transition-transform duration-300 group`}
              style={{ animationFillMode: "forwards" }}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-lg group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Star className="w-4 h-4" />
              </div>
              <p className="font-body text-foreground text-xl leading-relaxed pt-1.5 font-medium">
                {reason}
              </p>
              <Heart
                className="flex-shrink-0 w-6 h-6 text-primary/40 fill-current ml-auto mt-2 transition-colors duration-300 group-hover:text-primary"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveReasonsSection;
