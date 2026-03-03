import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

import birthdayCake from "@/assets/birthday-cake.jpg";
import weddingCake from "@/assets/wedding-cake.jpg";
import babyShowerCake from "@/assets/baby-shower-cake.jpg";
import hundredDayCake from "@/assets/100day-cake.jpg";
import engagementCake from "@/assets/engagement-cake.jpg";
import fondantCake from "@/assets/fondant-character-cake.jpg";
import chocolateCake from "@/assets/chocolate-mousse-cake.jpg";
import mochaCake from "@/assets/mocha-cake.jpg";

const services = [
  { title: "Custom Birthday Cakes", desc: "Personalized designs with your favorite themes, characters, and flavors.", img: birthdayCake },
  { title: "Wedding Cakes", desc: "Elegant multi-tier cakes with fondant flowers, gold leaf, and custom toppers.", img: weddingCake },
  { title: "Baby Shower Cakes", desc: "Sweet pastel designs perfect for welcoming your little one.", img: babyShowerCake },
  { title: "100-Day Celebration Cakes", desc: "Traditional and modern designs for this special milestone.", img: hundredDayCake },
  { title: "Engagement Cakes", desc: "Romantic cakes to celebrate your love story.", img: engagementCake },
  { title: "Fondant & Character Cakes", desc: "Intricate fondant work bringing any character or theme to life.", img: fondantCake },
  { title: "Chocolate Mousse Cakes", desc: "Rich, velvety chocolate mousse with premium ganache.", img: chocolateCake },
  { title: "Mocha & Marble Cakes", desc: "Coffee-infused marble swirls topped with French macaroons.", img: mochaCake },
];

const ServicesSection = () => (
  <section id="services" className="py-24 bg-gradient-blush">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-accent font-medium tracking-widest uppercase text-sm">What We Create</span>
        <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground">
          Our Signature Cakes
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group bg-background rounded-2xl overflow-hidden shadow-elegant hover:shadow-gold transition-shadow duration-300"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-xs rounded-full bg-blush text-blush-foreground">
                  Made Fresh Daily
                </Badge>
                <Badge variant="secondary" className="text-xs rounded-full bg-ivory text-muted-foreground">
                  Locally Loved Since 2010
                </Badge>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
