import { Button } from "@/components/ui/button";
import { Heart, ArrowDown } from "lucide-react";
import heroImage from "@/assets/romantic-hero-bg.jpg";
import { useRef } from "react";

const HeroSection = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const handlePlay = () => {
    audioRef.current?.play();
  };

  const scrollToLoveLetter = () => {
    document.getElementById('love-letter')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden floating-hearts bg-gradient-dreamy">
      {/* Play Button Top Right */}
      <div className="absolute top-6 right-8 z-20">
        <button
          onClick={handlePlay}
          className="bg-love-gold text-white px-6 py-2 rounded-full shadow-lg font-bold hover:bg-love-pink transition-all"
        >
          click me
        </button>
        <audio ref={audioRef} src="/music/LOve song.mp3" />
      </div>
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Floating Hearts */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 text-love-red/30 text-4xl animate-float-heart">♥</div>
        <div className="absolute top-40 right-20 text-love-pink/40 text-3xl animate-float-heart" style={{ animationDelay: '-2s' }}>♥</div>
        <div className="absolute bottom-40 left-20 text-love-gold/50 text-2xl animate-float-heart" style={{ animationDelay: '-4s' }}>♥</div>
        <div className="absolute bottom-20 right-10 text-love-red/35 text-5xl animate-float-heart" style={{ animationDelay: '-1s' }}>♥</div>
        <div className="absolute top-60 left-1/2 text-love-pink/30 text-3xl animate-float-heart" style={{ animationDelay: '-3s' }}>♥</div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Main Title */}
        <h1 className="font-romantic text-6xl md:text-8xl lg:text-9xl text-gradient-romantic mb-8 animate-fade-in-up glow-love">
          Sthandwa Sami,
        </h1>
        <h2 className="font-romantic text-5xl md:text-7xl lg:text-8xl text-gradient-sunset mb-12 animate-fade-in-up glow-gold" style={{ animationDelay: '0.3s' }}>
          Latoya
        </h2>

        {/* Subtitle */}
        <p className="font-elegant text-xl md:text-2xl lg:text-3xl text-love-deep/80 mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          A timeless celebration of our love story, written in the stars and sealed with forever promises
        </p>

        {/* CTA Button */}
        <Button
          onClick={scrollToLoveLetter}
          className="bg-gradient-romantic hover:bg-gradient-sunset text-white font-elegant text-lg px-8 py-4 rounded-full shadow-romantic hover-romantic transition-romantic animate-fade-in-up"
          style={{ animationDelay: '0.9s' }}
        >
          <Heart className="mr-2 h-5 w-5 animate-heartbeat" />
          Enter Our Love Story
        </Button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-love-red/70" />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-heart rounded-full opacity-20 animate-glow-pulse"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-gradient-romantic rounded-full opacity-30 animate-glow-pulse" style={{ animationDelay: '-1s' }}></div>
    </section>
  );
};

export default HeroSection;
