import FadeUp from "@/components/FadeUp";

const facilities = [
  { title: "Luxury Birthing Suites", desc: "Hotel-grade suites with medical-grade equipment, designed for comfort and safety.", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80" },
  { title: "Spa & Wellness Center", desc: "Prenatal massages, aromatherapy, and relaxation spaces for expecting mothers.", img: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=600&q=80" },
  { title: "Gourmet Kitchen", desc: "Chef-prepared meals tailored to nutritional needs of mothers and newborns.", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80" },
];

const FacilitiesSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Your Sanctuary</p>
            <h2 className="section-title">Premium Facilities</h2>
            <p className="section-subtitle">Where medical excellence meets five-star hospitality.</p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilities.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.15}>
              <div className="group rounded-3xl overflow-hidden glass-card hover-lift">
                <div className="overflow-hidden h-64">
                  <img src={f.img} alt={f.title} className="w-full h-full object-cover hover-scale-img" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">{f.title}</h3>
                  <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
