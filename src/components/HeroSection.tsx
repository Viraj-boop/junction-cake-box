import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

import weddingCake from "@/assets/wedding-cake.jpg";
import unicornCake from "@/assets/unicorn-cake.jpg";
import solarCake from "@/assets/solar-system-cake.jpg";
import hundredDayCake from "@/assets/100day-cake.jpg";
import fondantCake from "@/assets/fondant-character-cake.jpg";

const slides = [
  { src: weddingCake, alt: "Elegant wedding cake with gold accents" },
  { src: unicornCake, alt: "Pastel rainbow unicorn birthday cake" },
  { src: solarCake, alt: "Solar system themed birthday cake" },
  { src: hundredDayCake, alt: "100-day baby celebration cake" },
  { src: fondantCake, alt: "Custom fondant character cake" },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].src}
            alt={slides[current].alt}
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight text-primary-foreground mb-6">
            Custom Cakes That Turn Moments Into{" "}
            <span className="italic text-gold">Memories</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 font-light leading-relaxed">
            Serving Elmhurst & Queens since 2010 with handcrafted, beautifully
            designed cakes for every celebration.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="#order">
              <Button size="lg" className="rounded-full bg-accent text-accent-foreground hover:bg-gold font-semibold text-base px-8 shadow-gold">
                Order Custom Cake
              </Button>
            </a>
            <a href="#gallery">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8"
              >
                View Gallery
              </Button>
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2">
              <Star className="w-5 h-5 text-gold fill-gold" />
              <span className="text-primary-foreground text-sm font-medium">
                4.2 (91 Reviews) on Yelp
              </span>
            </div>
            <div className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2">
              <ShieldCheck className="w-5 h-5 text-green-400" />
              <span className="text-primary-foreground text-sm font-medium">
                Health Score: A
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              i === current ? "bg-gold w-8" : "bg-primary-foreground/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
