import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeUp from "@/components/FadeUp";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const team = [
  { name: "Dr. Sarah Mitchell", role: "Lead Obstetrician", bio: "Harvard-trained with over 20 years in high-risk obstetrics. Dr. Mitchell has delivered over 5,000 babies and is a leading voice in maternal health.", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80", specialties: ["High-Risk Pregnancy", "C-Section Expertise", "Multiple Births"] },
  { name: "Emma Richardson", role: "Senior Midwife", bio: "A passionate advocate for natural birthing, Emma brings 15 years of hands-on experience and a deeply personal approach to every mother she supports.", img: "https://images.unsplash.com/photo-1594824476967-48c8b964d8ba?w=600&q=80", specialties: ["Natural Birth", "Water Birth", "Hypnobirthing"] },
  { name: "Dr. James Chen", role: "Neonatologist", bio: "Specializing in newborn intensive care, Dr. Chen ensures every baby receives the most advanced and compassionate medical attention from day one.", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80", specialties: ["NICU", "Premature Care", "Newborn Health"] },
  { name: "Dr. Amara Obi", role: "Maternal Specialist", bio: "With 12 years focused on maternal mental health and postpartum wellness, Dr. Obi provides holistic care that goes beyond the physical.", img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&q=80", specialties: ["Postpartum Care", "Mental Wellness", "Lactation"] },
  { name: "Dr. Helena Rossi", role: "Fertility Specialist", bio: "A pioneer in reproductive medicine with global experience in IVF and fertility treatments, helping families realize their dreams.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80", specialties: ["IVF", "Reproductive Health", "Fertility Planning"] },
  { name: "Lisa Park", role: "Head Doula", bio: "Certified doula with a decade of experience in emotional and physical birth support. Lisa is known for her calming presence and unwavering advocacy.", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80", specialties: ["Birth Support", "Breathing Techniques", "Partner Coaching"] },
];

const Consultants = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20 px-4 bg-blush/30">
        <div className="container mx-auto text-center">
          <FadeUp>
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Meet the Team</p>
            <h1 className="section-title">Our Consultants</h1>
            <p className="section-subtitle">A world-class team of specialists committed to your care, comfort, and confidence.</p>
          </FadeUp>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto space-y-20">
          {team.map((person, i) => (
            <FadeUp key={person.name} delay={0.1}>
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:direction-rtl" : ""}`}>
                <div className={`overflow-hidden rounded-3xl ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <img src={person.img} alt={person.name} className="w-full h-96 object-cover hover-scale-img" />
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-primary">{person.role}</p>
                  <h2 className="font-display text-3xl font-semibold mt-1">{person.name}</h2>
                  <p className="font-body text-muted-foreground mt-4 leading-relaxed">{person.bio}</p>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {person.specialties.map((s) => (
                      <span key={s} className="font-body text-xs bg-blush text-foreground px-3 py-1.5 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <section className="section-padding bg-warm-brown text-cream text-center">
        <div className="container mx-auto max-w-2xl">
          <FadeUp>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-cream">Meet Your Care Team</h2>
            <p className="font-body text-cream/70 mt-4">Book a consultation and let us match you with the perfect specialist.</p>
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

export default Consultants;
