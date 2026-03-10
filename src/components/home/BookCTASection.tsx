import FadeUp from "@/components/FadeUp";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const BookCTASection = () => {
  return (
    <section className="section-padding bg-warm-brown text-cream">
      <div className="container mx-auto text-center max-w-3xl">
        <FadeUp>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-champagne mb-3">Begin Today</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-cream leading-tight">
            Your Journey to Motherhood<br />Starts with a <span className="italic text-champagne">Conversation</span>
          </h2>
          <p className="font-body text-cream/70 text-lg mt-6 leading-relaxed max-w-xl mx-auto">
            Schedule a complimentary consultation with our team. Let us understand your needs and design a care experience uniquely yours.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link to="/journey">
              <Button variant="gold" size="lg" className="text-base px-10 py-6">
                Book Your Consultation
              </Button>
            </Link>
            <a href="tel:+18002566601">
              <Button variant="premium-outline" size="lg" className="text-base px-10 py-6 border-champagne text-champagne hover:bg-champagne hover:text-warm-brown">
                Call Us Now
              </Button>
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default BookCTASection;
