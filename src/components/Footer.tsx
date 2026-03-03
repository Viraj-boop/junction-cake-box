import { Phone, MapPin, Clock, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="bg-warm text-primary-foreground py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <h3 className="font-display text-2xl font-bold mb-4">
            Junction <span className="text-gold">Cake Box</span>
          </h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Handcrafted custom cakes for every celebration. Proudly serving Elmhurst & Queens since 2010.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-primary-foreground/70">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold" />
              57-01 Junction Blvd, Elmhurst, NY 11373
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold" />
              <a href="tel:+17186990369" className="hover:text-primary-foreground">(718) 699-0369</a>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold" />
              Open Daily: 6:30 AM – 7:30 PM
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2 text-sm text-primary-foreground/70">
            <a href="#services" className="block hover:text-primary-foreground">Our Cakes</a>
            <a href="#gallery" className="block hover:text-primary-foreground">Gallery</a>
            <a href="#order" className="block hover:text-primary-foreground">Order Now</a>
            <a href="https://www.yelp.com/biz/junction-cake-box-elmhurst" target="_blank" rel="noopener noreferrer" className="block hover:text-primary-foreground">Yelp Reviews</a>
            <a href="#" className="flex items-center gap-1 hover:text-primary-foreground">
              <Instagram className="w-4 h-4" /> Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-8 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} Junction Cake Box. All rights reserved. Locally owned & operated in Elmhurst, NY.
      </div>
    </div>
  </footer>
);

export default Footer;
