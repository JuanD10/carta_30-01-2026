import { Music, Heart } from "lucide-react";

const OurSongSection = () => {
  return (
    <section className="py-20 px-4 romantic-gradient-bg">
      <div className="container max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-widest uppercase mb-4">
            <Music className="w-4 h-4" />
            Nuestra canción
            <Music className="w-4 h-4" />
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            🎵 La música de nuestro amor
          </h2>
        </div>
        
        <div className="romantic-card p-6 md:p-8 overflow-hidden">
          <div className="flex flex-col items-center">
            {/* Decorative header */}
            <div className="flex items-center gap-3 mb-6">
              <Heart className="w-6 h-6 text-primary fill-current animate-pulse-love" />
              <span className="font-display text-xl text-foreground">Para ti, mi amor</span>
              <Heart className="w-6 h-6 text-primary fill-current animate-pulse-love" />
            </div>
            
            {/* YouTube Embed */}
            <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-card">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/cz3KDu_Vgb8"
                title="Nuestra Canción"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            
            <p className="text-muted-foreground font-body text-center mt-6 italic">
              "Cada nota de esta canción me recuerda lo especial que eres para mí"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurSongSection;
