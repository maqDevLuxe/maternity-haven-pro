import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1920&q=80"
          alt="Mother and baby in premium lifestyle setting"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
      </div>

      <div className="container mx-auto relative z-10 pt-20">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-6"
          >
            Premium Maternity Care
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-foreground"
          >
            Where Every <br />
            <span className="text-primary italic">Mother</span> Blooms
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-body text-lg text-muted-foreground mt-6 max-w-lg leading-relaxed"
          >
            Experience world-class maternity care designed around you. From conception to cradle, 
            we provide bespoke medical excellence in an environment of unparalleled comfort.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <Link to="/journey">
              <Button variant="premium" size="lg" className="text-base px-8 py-6">
                Begin Your Journey
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="premium-outline" size="lg" className="text-base px-8 py-6">
                Explore Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
