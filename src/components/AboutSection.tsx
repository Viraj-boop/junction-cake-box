import { motion } from "framer-motion";
import { Heart, Palette, DollarSign, Leaf, Award } from "lucide-react";

const highlights = [
  { icon: Award, text: "Certified professionals" },
  { icon: Palette, text: "Custom designs" },
  { icon: DollarSign, text: "Affordable pricing" },
  { icon: Heart, text: "Fresh daily baking" },
  { icon: Leaf, text: "Vegan options available" },
];

const AboutSection = () => (
  <section id="about" className="py-24 bg-background">
    <div className="container mx-auto px-4 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <span className="text-accent font-medium tracking-widest uppercase text-sm">Our Story</span>
        <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground mb-8">
          About Junction Cake Box
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          At Junction Cake Box, we believe every celebration deserves a cake that's as special
          as the moment itself. Since 2010, we've proudly served Elmhurst with handcrafted cakes,
          custom fondant designs, and beautifully decorated pastries. Locally owned and operated,
          we combine artistry, flavor, and affordability to bring your ideas to life.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          {highlights.map((h) => (
            <div key={h.text} className="flex items-center gap-2 bg-blush rounded-full px-5 py-2.5">
              <h.icon className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-foreground">{h.text}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
