import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import garfieldCake from "@/assets/garfield-cake.jpg";
import dinosaurCake from "@/assets/dinosaur-cake.jpg";
import solarCake from "@/assets/solar-system-cake.jpg";
import weddingCake from "@/assets/wedding-cake.jpg";
import unicornCake from "@/assets/unicorn-cake.jpg";
import babyShowerCake from "@/assets/baby-shower-cake.jpg";
import chocolateCake from "@/assets/chocolate-mousse-cake.jpg";
import mochaCake from "@/assets/mocha-cake.jpg";
import fondantCake from "@/assets/fondant-character-cake.jpg";

const gallery = [
  { src: garfieldCake, alt: "Garfield character cake" },
  { src: dinosaurCake, alt: "Dinosaur birthday cake" },
  { src: fondantCake, alt: "Custom fondant character cake" },
  { src: solarCake, alt: "Solar system cake" },
  { src: weddingCake, alt: "Elegant wedding cake" },
  { src: unicornCake, alt: "Rainbow unicorn cake" },
  { src: babyShowerCake, alt: "Baby shower celebration cake" },
  { src: chocolateCake, alt: "Chocolate mousse cake" },
  { src: mochaCake, alt: "Mocha cake with macaroons" },
];

const GallerySection = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">Our Work</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground">
            Cake Gallery
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.map((img, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setLightbox(i)}
              className="aspect-square overflow-hidden rounded-2xl group cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-primary-foreground"
              onClick={() => setLightbox(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={gallery[lightbox].src}
              alt={gallery[lightbox].alt}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
