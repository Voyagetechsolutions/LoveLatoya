import { Button } from "@/components/ui/button";
import { Heart, Infinity as InfinityIcon } from "lucide-react";
import styles from "./ForeverSection.module.css";

const ForeverSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-romantic relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Hearts */}
        <div className="absolute top-10 left-10 text-white/20 text-6xl animate-float-heart">♥</div>
        <div className="absolute top-40 right-20 text-love-gold/30 text-4xl animate-float-heart  delayMinus2s">♥</div>
        <div className="absolute bottom-20 left-20 text-white/15 text-8xl animate-float-heart  delayMinus4s">♥</div>
        <div className="absolute bottom-40 right-10 text-love-gold/25 text-5xl animate-float-heart  delayMinus1s">♥</div>

        {/* Glowing Stars */}
        <div className="absolute top-60 left-40 w-3 h-3 bg-love-gold rounded-full animate-glow-pulse animate-delay--1s"></div>
        <div className="absolute top-60 left-40 w-3 h-3 bg-love-gold rounded-full animate-glow-pulse delayMinus1s"></div>
        <div className="absolute bottom-60 right-60 w-2 h-2 bg-white rounded-full animate-glow-pulse delayMinus2s"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Infinity Symbol */}
        <div className="mb-8 flex justify-center">
          <InfinityIcon className="w-16 h-16 text-white/80 animate-glow-pulse" />
        </div>

        {/* Main Message */}
        <h2 className="font-romantic text-5xl md:text-7xl text-white mb-8 animate-fade-in-up glow-gold">
          Forever & Always
        </h2>

        <div className="max-w-3xl mx-auto space-y-6 mb-12">
          <p className="font-elegant text-xl md:text-2xl text-white/90 leading-relaxed animate-fade-in-up delay0_3s">
            "No matter where life takes us, through every season, every challenge, every joy..."
          </p>

          <p className="font-elegant text-2xl md:text-3xl text-love-gold font-semibold animate-fade-in-up delay0_6s">
            I'll love you forever, Latoya
          </p>

          <p className="font-elegant text-lg md:text-xl text-white/80 leading-relaxed animate-fade-in-up delay0_9s">
            "You are my yesterday's dream, today's reality, and tomorrow's promise. In this life and beyond, you will always be the love of my life, the beat of my heart, and the song of my soul."
          </p>
        </div>

        {/* Decorative Hearts Row */}
        <div className="flex justify-center items-center gap-4 mb-12 animate-fade-in-up delay1_2s">
          <Heart className="w-6 h-6 text-love-gold animate-heartbeat" />
          <Heart className="w-8 h-8 text-white animate-heartbeat delay0_2s" />
          <Heart className="w-10 h-10 text-love-gold animate-heartbeat delay0_4s" />
          <Heart className="w-8 h-8 text-white animate-heartbeat delay0_6s" />
          <Heart className="w-6 h-6 text-love-gold animate-heartbeat delay0_8s" />
        </div>

        {/* Final Promise */}
        <div className="bg-gradient-to-r from-love-gold/20 to-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/20 animate-fade-in-up delay1_8s">
          <p className="font-romantic text-3xl md:text-4xl text-white mb-4">
            "Until the stars fall from the sky..."
          </p>
          <p className="font-elegant text-xl text-white/90 mb-6">
            I promise to love you with every breath, every heartbeat, every moment we share
          </p>

          {/* Signature */}
          <div className="border-t border-white/30 pt-6">
            <p className="font-romantic text-2xl text-love-gold">
              Your Sthandwa, Forever ♥
            </p>
          </div>
        </div>

        {/* Scroll to Top */}
        <div className="mt-12 animate-fade-in-up delay2_1s">
          <Button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            variant="outline"
            className="bg-transparent border-white/30 text-white hover:bg-white/20 rounded-full"
          >
            ↑ Back to Our Story
          </Button>
        </div>
      </div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-radial from-love-gold/30 to-transparent rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-radial from-white/20 to-transparent rounded-full"></div>
    </section>
  );
};

export default ForeverSection;
