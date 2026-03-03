import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Clock, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const OrderFormSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Order request submitted! We'll respond within 24 hours.");
  };

  if (submitted) {
    return (
      <section id="order" className="py-24 bg-gradient-blush">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <CheckCircle className="w-16 h-16 text-accent mx-auto mb-6" />
          <h2 className="text-3xl font-display font-bold text-foreground mb-4">Thank You!</h2>
          <p className="text-muted-foreground text-lg">We'll get back to you within 24 hours with your cake details.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="py-24 bg-gradient-blush">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">Get Started</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground mb-4">
            Order Your Custom Cake
          </h2>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-accent" /> Hassle-free pickup</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-accent" /> Quick response within 24 hours</span>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-background rounded-3xl p-8 shadow-elegant space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="name">Name *</Label>
              <Input id="name" required placeholder="Your name" className="mt-1 rounded-xl" />
            </div>
            <div>
              <Label htmlFor="phone">Phone *</Label>
              <Input id="phone" type="tel" required placeholder="(xxx) xxx-xxxx" className="mt-1 rounded-xl" />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@email.com" className="mt-1 rounded-xl" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label>Event Type</Label>
              <Select>
                <SelectTrigger className="mt-1 rounded-xl"><SelectValue placeholder="Select event" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="birthday">Birthday</SelectItem>
                  <SelectItem value="wedding">Wedding</SelectItem>
                  <SelectItem value="baby-shower">Baby Shower</SelectItem>
                  <SelectItem value="100-day">100-Day Celebration</SelectItem>
                  <SelectItem value="engagement">Engagement</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Cake Size</Label>
              <Select>
                <SelectTrigger className="mt-1 rounded-xl"><SelectValue placeholder="Select size" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="6inch">6" (8-10 servings)</SelectItem>
                  <SelectItem value="8inch">8" (12-16 servings)</SelectItem>
                  <SelectItem value="10inch">10" (20-25 servings)</SelectItem>
                  <SelectItem value="tiered">Tiered (30+ servings)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label>Flavor</Label>
              <Select>
                <SelectTrigger className="mt-1 rounded-xl"><SelectValue placeholder="Select flavor" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="vanilla">Vanilla</SelectItem>
                  <SelectItem value="chocolate">Chocolate</SelectItem>
                  <SelectItem value="red-velvet">Red Velvet</SelectItem>
                  <SelectItem value="mocha">Mocha</SelectItem>
                  <SelectItem value="strawberry">Strawberry</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="date">Pickup Date *</Label>
              <Input id="date" type="date" required className="mt-1 rounded-xl" />
            </div>
          </div>

          <div>
            <Label>Budget Range</Label>
            <Select>
              <SelectTrigger className="mt-1 rounded-xl"><SelectValue placeholder="Select budget" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="50-100">$50 – $100</SelectItem>
                <SelectItem value="100-200">$100 – $200</SelectItem>
                <SelectItem value="200-400">$200 – $400</SelectItem>
                <SelectItem value="400+">$400+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="details">Design Details</Label>
            <Textarea id="details" placeholder="Describe your dream cake – theme, colors, characters…" className="mt-1 rounded-xl min-h-[100px]" />
          </div>

          <Button type="submit" size="lg" className="w-full rounded-full bg-accent text-accent-foreground hover:bg-gold shadow-gold font-semibold text-base">
            Submit Cake Order Request
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default OrderFormSection;
