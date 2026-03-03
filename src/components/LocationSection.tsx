import { motion } from "framer-motion";
import { MapPin, Clock, Phone as PhoneIcon, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const LocationSection = () => (
  <section id="contact" className="py-24 bg-gradient-blush">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-medium tracking-widest uppercase text-sm">Find Us</span>
        <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground">
          Visit Our Bakery
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-elegant h-[400px]"
        >
          <iframe
            title="Junction Cake Box Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.5!2d-73.878!3d40.737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzEzLjIiTiA3M8KwNTInNDEuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <div className="space-y-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Address</h3>
                <p className="text-muted-foreground">57-01 Junction Blvd<br />Elmhurst, NY 11373</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Hours</h3>
                <p className="text-muted-foreground">Open Daily: 6:30 AM – 7:30 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center flex-shrink-0">
                <PhoneIcon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Phone</h3>
                <p className="text-muted-foreground">(718) 699-0369</p>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            Serving Elmhurst, Queens, Brooklyn & Manhattan
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:+17186990369">
              <Button className="rounded-full bg-accent text-accent-foreground hover:bg-gold gap-2 w-full sm:w-auto">
                <PhoneIcon className="w-4 h-4" /> Call Now
              </Button>
            </a>
            <a
              href="https://www.google.com/maps/dir//57-01+Junction+Blvd,+Elmhurst,+NY+11373"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="rounded-full border-accent text-accent hover:bg-accent hover:text-accent-foreground gap-2 w-full sm:w-auto">
                <Navigation className="w-4 h-4" /> Get Directions
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default LocationSection;
