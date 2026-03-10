import FadeUp from "@/components/FadeUp";

const NurserySection = () => {
  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&q=80"
        alt="Premium nursery"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center">
        <FadeUp>
          <div className="text-center">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-cream">
              A Nursery Designed <br />with <span className="italic text-champagne">Love</span>
            </h2>
            <p className="font-body text-cream/80 text-lg mt-4 max-w-lg mx-auto">
              Every detail crafted for the comfort and safety of your little one.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default NurserySection;
