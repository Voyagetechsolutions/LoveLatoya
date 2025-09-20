import { useState, useEffect, useRef } from "react";
import { Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import loveLetterBg from "@/assets/love-letter-bg.jpg";

const LoveLetterSection = () => {
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const loveMessage = `My Dearest Latoya,

Every morning I wake up grateful that God brought you into my life. You are my sunshine on cloudy days, my anchor when the world feels heavy, and my compass when I lose my way.

I still remember the very first time we met in 2024, when you came to South Africa to get your ID. At first, you didn't see me in that way — and honestly, I thought all I wanted was something simple, because your beauty caught me so deeply. But the moment we spent time together, my whole perspective shifted. That day, you showed me your shy, gentle side… and you made me that unforgettable "strange breakfast." To this day, I don't know what magic you put in that food, but from that moment on, my heart was yours.

Those first two months with you were some of the happiest days of my life, and even when you went back to Zimbabwe, nothing could stop the love that had already taken root between us. For the past year and six months, you have been my greatest joy. Yes, we've had our challenges, yes, we've had our fights — but never once have I doubted that you are the one my soul was searching for.

You have stood by me in ways no one else has. You even helped me earn my very first paycheck, and that moment will always remind me of how much of a blessing you are in my journey. You're not just the love of my life, Latoya — you are my biggest supporter, my closest friend, and the most irreplaceable soul I know.

Your laughter is the most beautiful music I have ever heard. Your smile lights up every room and every dark corner of my heart. You've taught me what it means to love unconditionally, to dream together, and to build a bond that nothing can break.

Through every season of our love, you've been my constant. And I want you to know this: I choose you, Latoya. Not just for today, not just for tomorrow — but for every single day, for the rest of my life.

I promise to love you in our best moments and in our worst. I promise to hold your hand through every adventure, to wipe your tears when life gets hard, and to make you laugh even when you don't feel like smiling.

You are my everything. My always. My forever.

With all my love,
Mthokozisi`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isTyping) {
            setIsTyping(true);
            let index = 0;
            const typeInterval = setInterval(() => {
              if (index < loveMessage.length) {
                setTypedText(loveMessage.slice(0, index + 1));
                index++;
              } else {
                clearInterval(typeInterval);
              }
            }, 50);
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('love-letter');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [loveMessage, isTyping]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  return (
    <section id="love-letter" className="py-20 px-4 bg-gradient-dreamy relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url(${loveLetterBg})` }}
      />
      
      {/* Decorative Hearts */}
      <div className="absolute top-10 right-10 text-love-pink/20 text-6xl animate-float-heart">♥</div>
      <div className="absolute bottom-10 left-10 text-love-gold/20 text-4xl animate-float-heart" style={{ animationDelay: '-3s' }}>♥</div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Music Player */}
        <div className="text-center mb-8">
          <Button
            onClick={togglePlay}
            className="bg-love-pink/20 hover:bg-love-pink/30 text-love-deep border-2 border-love-pink/30 hover:border-love-pink/50 backdrop-blur-sm transition-all duration-300 px-8 py-3 rounded-full font-romantic text-lg"
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5 mr-2" />
                Pause Me
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2" />
                Play Me
              </>
            )}
          </Button>
          <audio
            ref={audioRef}
            src="/tresor_sondela.mp3"
            onEnded={handleAudioEnded}
            preload="metadata"
          />
        </div>

        <div className="text-center mb-16">
          <h2 className="font-romantic text-5xl md:text-6xl text-gradient-romantic mb-4">
            A Letter From My Heart
          </h2>
          <div className="w-24 h-1 bg-gradient-romantic mx-auto rounded-full"></div>
        </div>
        
        <div className="relative">
          {/* Letter Container */}
          <div className="bg-love-cream/90 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-soft border border-love-pink/20 relative">
            {/* Paper Lines Effect */}
            <div className="absolute inset-0 bg-repeat-y opacity-5" style={{
              backgroundImage: `linear-gradient(transparent 31px, hsl(var(--love-pink)) 32px)`
            }}></div>
            
            {/* Letter Content */}
            <div className="relative z-10">
              <pre className="font-elegant text-lg md:text-xl text-love-deep leading-relaxed whitespace-pre-wrap">
                {typedText}
                {isTyping && (
                  <span className="animate-blink-caret border-r-2 border-love-red ml-1"></span>
                )}
              </pre>
            </div>
            
            {/* Decorative Rose */}
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-romantic rounded-full opacity-30"></div>
          </div>
          
          {/* Letter Seal */}
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
            <div className="w-12 h-12 bg-gradient-romantic rounded-full flex items-center justify-center shadow-soft">
              <span className="text-white text-xl">♥</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetterSection;