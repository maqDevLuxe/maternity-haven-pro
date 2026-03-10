import FadeUp from "@/components/FadeUp";

const articles = [
  { title: "The Art of Gentle Birthing", category: "Birth Stories", img: "https://images.unsplash.com/photo-1493894473891-10fc1e5dbd22?w=500&q=80", date: "March 2026" },
  { title: "Nutrition in Your Third Trimester", category: "Wellness", img: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=500&q=80", date: "February 2026" },
  { title: "Bonding with Your Newborn", category: "Motherhood", img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?w=500&q=80", date: "January 2026" },
];

const JournalSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Insights & Stories</p>
            <h2 className="section-title">Maternity & Motherhood Journal</h2>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {articles.map((a, i) => (
            <FadeUp key={a.title} delay={i * 0.12}>
              <article className="group cursor-pointer">
                <div className="overflow-hidden rounded-2xl mb-4 aspect-[4/3]">
                  <img src={a.img} alt={a.title} className="w-full h-full object-cover hover-scale-img" />
                </div>
                <span className="font-body text-xs tracking-[0.2em] uppercase text-primary">{a.category}</span>
                <h3 className="font-display text-xl font-semibold mt-1 group-hover:text-primary transition-colors">{a.title}</h3>
                <p className="font-body text-sm text-muted-foreground mt-1">{a.date}</p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JournalSection;
