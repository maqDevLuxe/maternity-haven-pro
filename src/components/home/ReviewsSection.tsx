import FadeUp from "@/components/FadeUp";
import { Star } from "lucide-react";

const reviews = [
  { name: "Alexandra P.", text: "Bloom Maternity gave me the most extraordinary birth experience. The care, the luxury, the attention to detail — everything was beyond what I imagined.", rating: 5 },
  { name: "Sophia L.", text: "From my first scan to bringing our daughter home, every moment was handled with such grace and professionalism. I felt like royalty.", rating: 5 },
  { name: "Maria K.", text: "The postpartum support was incredible. Having a dedicated team check in on me and my baby made all the difference in those early weeks.", rating: 5 },
];

const ReviewsSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Voices of Trust</p>
            <h2 className="section-title">Mother Reviews</h2>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reviews.map((r, i) => (
            <FadeUp key={r.name} delay={i * 0.12}>
              <div className="glass-card p-8 hover-lift h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} size={16} className="fill-rose-gold text-rose-gold" />
                  ))}
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed italic flex-1">"{r.text}"</p>
                <p className="font-display text-base font-semibold mt-4">{r.name}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
