import { Camera, Heart } from "lucide-react";
import momento1 from "@/assets/momento-1.jpeg";
import momento2 from "@/assets/momento-2.jpeg";
import momento3 from "@/assets/momento-3.jpeg";

const moments = [
  {
    image: momento1,
    caption: "Juntos, siempre más fuertes",
  },
  {
    image: momento2,
    caption: "Nuestros besos bajo las estrellas",
  },
  {
    image: momento3,
    caption: "Mi compañera de aventuras",
  },
];

const MomentsGallery = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-widest uppercase mb-4">
            <Camera className="w-4 h-4" />
            Nuestros recuerdos
            <Camera className="w-4 h-4" />
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Momentos inolvidables 📸
          </h2>
          <p className="text-muted-foreground font-body">
            Cada foto cuenta nuestra historia de amor
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {moments.map((moment, index) => (
            <div
              key={index}
              className={`group romantic-card overflow-hidden opacity-0 animate-fade-in-scale stagger-${index + 1}`}
              style={{ animationFillMode: "forwards" }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={moment.image}
                  alt={moment.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Heart className="absolute top-4 right-4 w-6 h-6 text-white fill-primary opacity-0 group-hover:opacity-100 transition-all duration-300 animate-pulse-love" />
              </div>
              <div className="p-4 text-center">
                <p className="font-body text-foreground text-sm md:text-base">
                  {moment.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MomentsGallery;
