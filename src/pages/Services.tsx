import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeUp from "@/components/FadeUp";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Baby, Heart, Stethoscope, Flower2, Sparkles, ShieldCheck } from "lucide-react";

const services = [
  { icon: Stethoscope, title: "Prenatal Care", desc: "Comprehensive health monitoring, scans, and wellness programs throughout your pregnancy.", img: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80" },
  { icon: Baby, title: "Labour & Delivery", desc: "Expert-led delivery in luxury suites with state-of-the-art medical technology.", img: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80" },
  { icon: Heart, title: "Postpartum Recovery", desc: "Dedicated aftercare with lactation support, wellness checks, and emotional guidance.", img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?w=600&q=80" },
  { icon: Flower2, title: "Fertility Services", desc: "Personalised fertility consultations, IVF support, and reproductive health guidance.", img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&q=80" },
  { icon: Sparkles, title: "Spa & Wellness", desc: "Prenatal massages, yoga sessions, hydrotherapy, and relaxation treatments.", img: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=600&q=80" },
  { icon: ShieldCheck, title: "High-Risk Pregnancy", desc: "Specialised monitoring and care plans for complex pregnancies with 24/7 specialist access.", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80" },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 bg-blush/30">
        <div className="container mx-auto text-center">
          <FadeUp>
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">What We Offer</p>
            <h1 className="section-title">Our Services</h1>
            <p className="section-subtitle">Every service is designed to provide unparalleled care, comfort, and confidence throughout your journey.</p>
          </FadeUp>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <FadeUp key={s.title} delay={i * 0.1}>
                <div className="group glass-card overflow-hidden hover-lift h-full">
                  <div className="overflow-hidden h-56">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover hover-scale-img" />
                  </div>
                  <div className="p-6">
                    <s.icon size={24} className="text-primary mb-3" />
                    <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                    <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-warm-brown text-cream text-center">
        <div className="container mx-auto max-w-2xl">
          <FadeUp>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-cream">
              Ready to experience premium care?
            </h2>
            <p className="font-body text-cream/70 mt-4">Book a consultation to discuss which services best suit your needs.</p>
            <Link to="/journey" className="inline-block mt-8">
              <Button variant="gold" size="lg" className="text-base px-10 py-6">Book Consultation</Button>
            </Link>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
