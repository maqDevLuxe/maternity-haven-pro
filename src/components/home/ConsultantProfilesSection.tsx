import FadeUp from "@/components/FadeUp";
import { Link } from "react-router-dom";

const consultants = [
  { name: "Dr. Sarah Mitchell", role: "Lead Obstetrician", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80", exp: "20+ years" },
  { name: "Emma Richardson", role: "Senior Midwife", img: "https://images.unsplash.com/photo-1594824476967-48c8b964d8ba?w=400&q=80", exp: "15 years" },
  { name: "Dr. James Chen", role: "Neonatologist", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80", exp: "18 years" },
  { name: "Dr. Amara Obi", role: "Maternal Specialist", img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80", exp: "12 years" },
];

const ConsultantProfilesSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Your Care Team</p>
            <h2 className="section-title">Consultant Profiles</h2>
            <p className="section-subtitle">World-renowned specialists dedicated to your wellbeing.</p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {consultants.map((c, i) => (
            <FadeUp key={c.name} delay={i * 0.1}>
              <Link to="/consultants" className="group text-center">
                <div className="overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                  <img src={c.img} alt={c.name} className="w-full h-full object-cover hover-scale-img" />
                </div>
                <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                <p className="font-body text-sm text-primary">{c.role}</p>
                <p className="font-body text-xs text-muted-foreground mt-1">{c.exp} experience</p>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConsultantProfilesSection;
