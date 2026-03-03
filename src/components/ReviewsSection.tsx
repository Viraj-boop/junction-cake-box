import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  { text: "I had very specific ideas for my father's 105th birthday cake. It was delicious!", author: "Wind V." },
  { text: "They created the most stunning 100-Day cake. Beyond amazing.", author: "Li L." },
  { text: "I ordered last minute and it exceeded all expectations.", author: "Dayanara D." },
  { text: "Solar system cake was amazing! We'll use them again.", author: "Chisa C." },
];

const ReviewsSection = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reviews" className="py-24 bg-gradient-blush">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground mb-12">
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="relative">
          <button
            onClick={() => setIdx((i) => (i - 1 + reviews.length) % reviews.length)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={() => setIdx((i) => (i + 1) % reviews.length)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 text-muted-foreground hover:text-foreground"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-gold fill-gold" />
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl font-display italic text-foreground leading-relaxed mb-6">
              "{reviews[idx].text}"
            </blockquote>
            <p className="text-muted-foreground font-medium">— {reviews[idx].author}</p>
          </motion.div>
        </div>

        <div className="mt-10">
          <a
            href="https://www.yelp.com/biz/junction-cake-box-elmhurst"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="rounded-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              Read More Reviews on Yelp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
