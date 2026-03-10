import FadeUp from "@/components/FadeUp";
import { Phone, MessageCircle, Clock } from "lucide-react";

const ConciergeSection = () => {
  return (
    <section className="section-padding bg-blush/30">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
          <FadeUp>
            <div>
              <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Always Here for You</p>
              <h2 className="section-title text-left">24/7 Concierge Support</h2>
              <p className="font-body text-muted-foreground mt-4 leading-relaxed">
                Your dedicated concierge team is available around the clock. From scheduling appointments 
                to arranging last-minute needs, we ensure your journey is seamless and stress-free.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  { icon: Phone, text: "Direct line to your care team" },
                  { icon: MessageCircle, text: "Instant messaging support" },
                  { icon: Clock, text: "Response within 5 minutes" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <span className="font-body text-sm">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80"
                alt="Concierge support"
                className="w-full h-80 object-cover hover-scale-img"
              />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

export default ConciergeSection;
