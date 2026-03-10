import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeUp from "@/components/FadeUp";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

const Journey = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", trimester: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! Our team will reach out within 24 hours.");
    setFormData({ name: "", email: "", phone: "", trimester: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 bg-blush/30">
        <div className="container mx-auto text-center">
          <FadeUp>
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Start Here</p>
            <h1 className="section-title">Begin Your Journey</h1>
            <p className="section-subtitle">Schedule a complimentary consultation with our team and take the first step toward an extraordinary maternity experience.</p>
          </FadeUp>
        </div>
      </section>

      {/* Timeline recap */}
      <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          <FadeUp>
            <h2 className="section-title text-center mb-12">What to Expect</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "A private session to understand your needs, preferences, and create a personalised plan." },
              { step: "02", title: "Care Plan", desc: "Your dedicated team designs a bespoke care journey tailored to your pregnancy stage." },
              { step: "03", title: "Welcome Home", desc: "From your first visit to bringing baby home, we're with you every step of the way." },
            ].map((s, i) => (
              <FadeUp key={s.step} delay={i * 0.15}>
                <div className="glass-card p-8 text-center hover-lift">
                  <span className="font-display text-5xl font-bold text-primary/20">{s.step}</span>
                  <h3 className="font-display text-xl font-semibold mt-2">{s.title}</h3>
                  <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed">{s.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto max-w-2xl">
          <FadeUp>
            <div className="glass-card p-8 md:p-12">
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-center mb-8">Book Your Consultation</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="font-body text-sm text-muted-foreground block mb-2">Full Name</label>
                    <input
                      type="text" required value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm text-muted-foreground block mb-2">Email</label>
                    <input
                      type="email" required value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="font-body text-sm text-muted-foreground block mb-2">Phone</label>
                    <input
                      type="tel" value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm text-muted-foreground block mb-2">Trimester</label>
                    <select
                      value={formData.trimester}
                      onChange={(e) => setFormData({ ...formData, trimester: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                    >
                      <option value="">Select</option>
                      <option>Planning</option>
                      <option>First Trimester</option>
                      <option>Second Trimester</option>
                      <option>Third Trimester</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="font-body text-sm text-muted-foreground block mb-2">Message</label>
                  <textarea
                    rows={4} value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition resize-none"
                  />
                </div>
                <Button variant="premium" size="lg" className="w-full text-base py-6">
                  Submit Consultation Request
                </Button>
              </form>
            </div>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Journey;
