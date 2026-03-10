import FadeUp from "@/components/FadeUp";

const steps = [
  { week: "Week 1–12", title: "First Bloom", desc: "Initial consultations, health assessments, and creating your personalized birth plan.", img: "https://images.unsplash.com/photo-1493894473891-10fc1e5dbd22?w=400&q=80" },
  { week: "Week 13–26", title: "Nurturing Growth", desc: "Regular scans, prenatal yoga, nutrition guidance, and bonding sessions.", img: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&q=80" },
  { week: "Week 27–36", title: "Preparing to Bloom", desc: "Birth preparation classes, hospital tours, and finalizing your care team.", img: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&q=80" },
  { week: "Week 37–40+", title: "The Grand Arrival", desc: "Your dedicated team ensures a safe, supported, and beautiful delivery experience.", img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400&q=80" },
  { week: "Postpartum", title: "New Beginnings", desc: "Comprehensive aftercare, lactation support, and wellness check-ins for mother and baby.", img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?w=400&q=80" },
];

const JourneySection = () => {
  return (
    <section className="section-padding bg-blush/30">
      <div className="container mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Your Path</p>
            <h2 className="section-title">The Maternity Journey</h2>
            <p className="section-subtitle">A carefully curated experience from your first visit to welcoming your newborn.</p>
          </div>
        </FadeUp>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-primary/20 -translate-x-1/2" />

          {steps.map((step, i) => (
            <FadeUp key={step.title} delay={i * 0.12}>
              <div className={`relative flex flex-col md:flex-row items-center gap-6 mb-16 ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full -translate-x-1/2 z-10" />

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <span className="font-body text-xs tracking-[0.2em] uppercase text-primary">{step.week}</span>
                  <h3 className="font-display text-2xl font-semibold mt-1">{step.title}</h3>
                  <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed">{step.desc}</p>
                </div>

                {/* Image */}
                <div className="hidden md:block md:w-1/2">
                  <div className={`overflow-hidden rounded-2xl ${i % 2 === 0 ? "ml-16" : "mr-16"}`}>
                    <img src={step.img} alt={step.title} className="w-full h-48 object-cover hover-scale-img" />
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
