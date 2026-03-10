import FadeUp from "@/components/FadeUp";
import { Shield, Heart, Baby, Clock } from "lucide-react";

const metrics = [
  { icon: Shield, value: "99.8%", label: "Safe Delivery Rate" },
  { icon: Heart, value: "100%", label: "Patient Satisfaction" },
  { icon: Baby, value: "24/7", label: "Neonatal Intensive Care" },
  { icon: Clock, value: "<3 min", label: "Emergency Response Time" },
];

const MetricsSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Excellence in Care</p>
            <h2 className="section-title">Safety & Care Metrics</h2>
          </div>
        </FadeUp>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {metrics.map((m, i) => (
            <FadeUp key={m.label} delay={i * 0.1}>
              <div className="text-center glass-card p-8 hover-lift">
                <m.icon size={32} className="text-primary mx-auto mb-4" />
                <p className="font-display text-3xl md:text-4xl font-bold text-foreground">{m.value}</p>
                <p className="font-body text-sm text-muted-foreground mt-2">{m.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
