import { motion } from "framer-motion";
import { CalendarCheck, Truck, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import weddingCake from "@/assets/wedding-cake.jpg";

const features = [
  { icon: CalendarCheck, text: "Professional cake consultation" },
  { icon: Truck, text: "Delivery options available" },
  { icon: MessageCircle, text: "Custom fondant work" },
  { icon: Clock, text: "1 week advance order recommended" },
];

const WeddingSection = () => (
  <section className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-elegant"
        >
          <img src={weddingCake} alt="Elegant wedding cake" loading="lazy" className="w-full h-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">Weddings & Events</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground mb-6">
            Your Dream Wedding Cake
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            From elegant tiered designs to intricate fondant work, we create stunning
            centerpieces for your most special day. Every wedding cake is a work of art,
            crafted with premium ingredients and meticulous attention to detail.
          </p>

          <div className="space-y-4 mb-8">
            {features.map((f) => (
              <div key={f.text} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center">
                  <f.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-foreground font-medium">{f.text}</span>
              </div>
            ))}
          </div>

          <a href="#order">
            <Button size="lg" className="rounded-full bg-accent text-accent-foreground hover:bg-gold shadow-gold font-semibold">
              Book Your Cake Consultation
            </Button>
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default WeddingSection;
