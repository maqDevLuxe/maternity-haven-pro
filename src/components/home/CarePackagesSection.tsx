import FadeUp from "@/components/FadeUp";
import { Star, Crown, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const packages = [
  {
    icon: Star,
    name: "Essential Bloom",
    price: "From $4,500",
    features: ["Dedicated midwife", "Birth planning", "Prenatal classes", "24/7 helpline", "Private room"],
  },
  {
    icon: Crown,
    name: "Signature Suite",
    price: "From $8,900",
    features: ["Everything in Essential", "Personal doula", "Luxury suite", "Spa treatments", "Gourmet meals", "Postpartum care"],
    featured: true,
  },
  {
    icon: Gem,
    name: "Royal Bloom",
    price: "From $15,000",
    features: ["Everything in Signature", "Private floor", "Concierge team", "Partner accommodation", "Newborn photography", "6-month aftercare"],
  },
];

const CarePackagesSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Tailored for You</p>
            <h2 className="section-title">Bespoke Care Packages</h2>
            <p className="section-subtitle">Every journey is unique. Choose the level of care that feels right for your family.</p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <FadeUp key={pkg.name} delay={i * 0.15}>
              <div className={`rounded-3xl p-8 h-full flex flex-col ${
                pkg.featured 
                  ? "gold-gradient shadow-2xl scale-105 relative" 
                  : "glass-card"
              }`}>
                {pkg.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-body tracking-wider px-4 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                )}
                <pkg.icon size={28} className={pkg.featured ? "text-warm-brown" : "text-primary"} />
                <h3 className="font-display text-xl font-semibold mt-4">{pkg.name}</h3>
                <p className={`font-display text-2xl font-bold mt-2 ${pkg.featured ? "text-warm-brown" : "text-foreground"}`}>
                  {pkg.price}
                </p>
                <ul className="mt-6 space-y-3 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="font-body text-sm flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="mt-8">
                  <Button variant={pkg.featured ? "premium" : "premium-outline"} className="w-full">
                    Learn More
                  </Button>
                </Link>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarePackagesSection;
