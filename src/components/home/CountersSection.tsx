import FadeUp from "@/components/FadeUp";
import { useEffect, useRef, useState } from "react";

const counters = [
  { value: 12500, suffix: "+", label: "Healthy Deliveries" },
  { value: 25, suffix: "+", label: "Years of Excellence" },
  { value: 98, suffix: "%", label: "Mothers Recommend Us" },
  { value: 150, suffix: "+", label: "Expert Specialists" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <div ref={ref} className="font-display text-4xl md:text-5xl font-bold text-foreground">
      {count.toLocaleString()}{suffix}
    </div>
  );
};

const CountersSection = () => {
  return (
    <section className="section-padding gold-gradient">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {counters.map((c, i) => (
            <FadeUp key={c.label} delay={i * 0.1}>
              <Counter target={c.value} suffix={c.suffix} />
              <p className="font-body text-sm text-warm-brown/70 mt-2">{c.label}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountersSection;
