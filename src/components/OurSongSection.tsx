import { Music, Play, SkipBack, SkipForward, Pause, Volume2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import albumArt from "@/assets/hero-new.jpg";
import { Slider } from "@/components/ui/slider";

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}

const OurSongSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isApiReady, setIsApiReady] = useState(false);
  const playerRef = useRef<any>(null);
  const progressInterval = useRef<any>(null);

  useEffect(() => {
    // Load YouTube API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        setIsApiReady(true);
      };
    } else {
      setIsApiReady(true);
    }

    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, []);

  useEffect(() => {
    if (isApiReady && !playerRef.current) {
      playerRef.current = new window.YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'cz3KDu_Vgb8',
        playerVars: {
          autoplay: 0,
          controls: 0,
          showinfo: 0,
          modestbranding: 1,
          loop: 1,
          playlist: 'cz3KDu_Vgb8'
        },
        events: {
          onReady: (event: any) => {
            setDuration(event.target.getDuration());
          },
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              startProgressTimer();
            } else {
              setIsPlaying(false);
              stopProgressTimer();
            }
          }
        }
      });
    }
  }, [isApiReady]);

  const startProgressTimer = () => {
    if (progressInterval.current) clearInterval(progressInterval.current);
    progressInterval.current = setInterval(() => {
      if (playerRef.current && playerRef.current.getCurrentTime) {
        setCurrentTime(playerRef.current.getCurrentTime());
      }
    }, 1000);
  };

  const stopProgressTimer = () => {
    if (progressInterval.current) clearInterval(progressInterval.current);
  };

  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  const handleSeek = (value: number[]) => {
    if (playerRef.current) {
      playerRef.current.seekTo(value[0], true);
      setCurrentTime(value[0]);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="py-24 px-4 romantic-gradient-bg relative overflow-hidden">
      {/* Hidden YouTube Container */}
      <div id="youtube-player" className="hidden"></div>

      <div className="container max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="inline-flex items-center gap-3 text-primary text-sm font-bold tracking-[0.2em] uppercase bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-primary/20 shadow-sm">
            <Music className="w-4 h-4" />
            Nuestra Canción
            <Music className="w-4 h-4" />
          </span>
        </div>

        <div className="flex justify-center animate-fade-in-scale">
          <div className="w-full max-w-[400px] bg-white rounded-[3.5rem] p-10 shadow-[0_30px_70px_rgba(255,105,180,0.2)] border border-pink-50 relative overflow-hidden group">

            <Volume2 className="absolute top-10 right-10 w-8 h-8 text-slate-100" />

            <div className="flex flex-col items-center">
              {/* Album Art with pulse effect when playing */}
              <div className="relative w-64 h-64 mb-10">
                <div className={`absolute inset-0 bg-primary/20 rounded-[3rem] blur-2xl transition-all duration-1000 ${isPlaying ? 'opacity-60 scale-110 animate-pulse' : 'opacity-0 scale-100'}`} />
                <div className={`relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white transition-all duration-700 ${isPlaying ? 'scale-105 rotate-2' : ''}`}>
                  <img
                    src={albumArt}
                    alt="Portada"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Song Info */}
              <div className="text-center mb-10">
                <p className="text-primary font-bold tracking-widest text-xs uppercase mb-4 flex items-center justify-center gap-2">
                  Reproduciendo <div className={`w-2 h-2 rounded-full bg-primary ${isPlaying ? 'animate-ping' : ''}`} />
                </p>
                <h3 className="font-display text-4xl font-bold text-slate-800 mb-2 leading-tight">Mi Declaración</h3>
                <p className="font-body text-slate-400 text-xl italic font-medium">Juan & Tú</p>
              </div>

              {/* Interactive Progress Bar */}
              <div className="w-full mb-10">
                <Slider
                  defaultValue={[0]}
                  value={[currentTime]}
                  max={duration || 100}
                  step={1}
                  onValueChange={handleSeek}
                  className="mb-3 cursor-pointer"
                />
                <div className="flex justify-between text-xs font-bold text-slate-400 font-mono tracking-tighter">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Functional Controls */}
              <div className="flex items-center justify-between w-full px-6">
                <button className="text-slate-300 hover:text-primary transition-all hover:scale-110 active:scale-90">
                  <SkipBack className="w-9 h-9 fill-current" />
                </button>

                <button
                  onClick={togglePlay}
                  className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white shadow-[0_15px_35px_rgba(255,105,180,0.4)] hover:scale-110 transition-all active:scale-95 z-20"
                >
                  {isPlaying ? (
                    <Pause className="w-12 h-12 fill-current" />
                  ) : (
                    <Play className="w-12 h-12 fill-current ml-2" />
                  )}
                </button>

                <button className="text-slate-300 hover:text-primary transition-all hover:scale-110 active:scale-90" onClick={() => playerRef.current?.seekTo(0)}>
                  <SkipForward className="w-9 h-9 fill-current" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center mt-12 text-primary/60 font-medium italic animate-pulse-love text-lg">
          "Escucha bien cada palabra, porque es lo que late en mi pecho por ti..."
        </p>
      </div>
    </section>
  );
};

export default OurSongSection;
