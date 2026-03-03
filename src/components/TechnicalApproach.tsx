
"use client";

import { useEffect, useRef } from "react";
import { Search, Layers, ShieldCheck, Zap } from "lucide-react";

const principles = [
  {
    title: "Modular Design",
    description: "Building systems as isolated, interchangeable components to ensure maintainability and rapid iteration.",
    icon: <Layers className="h-6 w-6" />,
  },
  {
    title: "Full Observability",
    description: "Implementing deep telemetry and logging to ensure every automated workflow is transparent and debuggable.",
    icon: <Search className="h-6 w-6" />,
  },
  {
    title: "Scalable Security",
    description: "Architecting security-first backend systems that handle authentication and data integrity at scale.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
  {
    title: "Performance Tuning",
    description: "Constant optimization of system bottlenecks, from database queries to model inference latency.",
    icon: <Zap className="h-6 w-6" />,
  },
];

export function TechnicalApproach() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal-on-scroll");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="approach" ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal-on-scroll">
          <h2 className="text-primary font-headline tracking-wider text-sm uppercase mb-4">Engineering Philosophy</h2>
          <h3 className="text-4xl font-bold tracking-tight">Technical Approach</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {principles.map((p, idx) => (
            <div
              key={p.title}
              className="reveal-on-scroll flex items-start space-x-6 p-8 rounded-2xl bg-secondary/10 border border-white/5"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                {p.icon}
              </div>
              <div>
                <h4 className="text-xl font-bold font-headline mb-3">{p.title}</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
