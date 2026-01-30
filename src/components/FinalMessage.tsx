import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

const FinalMessage = () => {
  const [showResponse, setShowResponse] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleForgiveness = async () => {
    setIsSending(true);

    // Mostramos la respuesta inmediatamente para que la experiencia sea fluida
    setShowResponse(true);

    try {
      // Enviamos la notificación por correo de forma silenciosa usando FormSubmit
      // La primera vez que se use, FormSubmit enviará un correo de confirmación a Juan
      await fetch("https://formsubmit.co/ajax/juansalas101014@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Mensaje: "¡BUENAS NOTICIAS! Tu princesa te ha perdonado. ❤️",
          Estado: "Perdonado",
          Detalle: "Ella presionó el botón de '¿Me perdonas?' en tu página especial.",
          _subject: "¡YA TE PERDONÓ! 😍 - My Princess's Heart"
        })
      });
    } catch (error) {
      console.error("Error al enviar el correo:", error);
    } finally {
      setIsSending(false);
    }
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
            <Sparkles className="w-10 h-10 text-primary/60 mx-auto mb-6 opacity-80" />

            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
              "Eres mi vida entera.<br />
              <span className="text-primary drop-shadow-sm">¿Empezamos de nuevo?</span>"
            </h2>

            <div className="romantic-card p-10 mb-12 inline-block bg-white/40 backdrop-blur-md border-white/50 shadow-xl rounded-[2.5rem]">
              <p className="font-body text-primary/60 text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                Para siempre tuyo
              </p>
              <p className="font-display text-4xl md:text-5xl text-foreground italic font-semibold">
                Juan <Heart className="inline w-8 h-8 text-primary fill-current animate-pulse-love" />
              </p>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <button
                onClick={handleForgiveness}
                disabled={isSending}
                className="relative love-button text-2xl px-16 py-6 animate-pulse-love bg-primary hover:bg-primary/90 text-white rounded-full shadow-2xl transition-all transform hover:scale-110 active:scale-95 border-b-4 border-rose-700 font-bold"
              >
                <span className="flex items-center gap-4">
                  {isSending ? "Enviando amor..." : "¿Me perdonas?"}
                  <Heart className={`w-8 h-8 fill-current ${isSending ? 'animate-ping' : ''}`} />
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center animate-fade-in-scale">
            <div className="mb-10">
              {[...Array(5)].map((_, i) => (
                <Heart
                  key={i}
                  className="inline-block text-primary fill-current mx-2 animate-pulse-love"
                  style={{
                    width: `${40 + Math.abs(2 - i) * 15}px`,
                    height: `${40 + Math.abs(2 - i) * 15}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>

            <h2 className="font-display text-5xl md:text-7xl font-bold text-primary mb-8 glow-text animate-bounce">
              ¡Gracias, mi amor! 💕
            </h2>

            <p className="font-body text-2xl md:text-3xl text-foreground mb-10 leading-relaxed max-w-lg mx-auto font-medium">
              Prometo amarte mejor cada día. Eres todo para mí, mi princesa hermosa.
            </p>

            <div className="romantic-card p-8 md:p-10 inline-block bg-white/60 backdrop-blur-lg rounded-[2rem] shadow-2xl border border-white/80">
              <p className="font-display text-3xl md:text-4xl text-foreground italic font-bold">
                Te amo infinitamente ∞
              </p>
            </div>

            <div className="mt-16 flex justify-center gap-3">
              {[...Array(8)].map((_, i) => (
                <Heart
                  key={i}
                  className="text-primary/70 fill-current animate-float-heart"
                  style={{
                    width: `${20 + i * 4}px`,
                    height: `${20 + i * 4}px`,
                    animationDelay: `${i * 0.25}s`,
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
