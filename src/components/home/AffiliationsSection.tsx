import FadeUp from "@/components/FadeUp";

const logos = [
  { name: "Johns Hopkins", abbr: "JH" },
  { name: "Mayo Clinic", abbr: "MC" },
  { name: "Cleveland Clinic", abbr: "CC" },
  { name: "Stanford Health", abbr: "SH" },
  { name: "Mount Sinai", abbr: "MS" },
];

const AffiliationsSection = () => {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="container mx-auto text-center">
        <FadeUp>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-10">
            Trusted by Elite Medical Institutions
          </p>
        </FadeUp>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
          {logos.map((logo, i) => (
            <FadeUp key={logo.name} delay={i * 0.1}>
              <div className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity duration-500">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center font-display text-lg text-muted-foreground">
                  {logo.abbr}
                </div>
                <span className="font-body text-xs text-muted-foreground tracking-wider">{logo.name}</span>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AffiliationsSection;
