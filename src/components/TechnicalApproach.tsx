"use client";

import { useEffect, useRef } from "react";
import { Search, Layers, ShieldCheck, Zap } from "lucide-react";

const principles = [
  {
    title: "Modular Platform Design",
    description: "Building systems as isolated, interchangeable components to ensure maintainability and rapid platform evolution.",
    icon: <Layers className="h-6 w-6" />,
  },
  {
    title: "Observability-First",
    description: "Implementing deep telemetry and performance instrumentation to ensure every distributed component is transparent.",
    icon: <Search className="h-6 w-6" />,
  },
  {
    title: "Operational Resilience",
    description: "Architecting security-first backend systems that maintain data integrity and availability at cloud scale.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
  {
    title: "Performance Optimization",
    description: "Constant tuning of system bottlenecks, from database indexing to message queue throughput and latency.",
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16 reveal-on-scroll">
          <div className="p-8 rounded-2xl bg-secondary/10 border border-white/5">
            <h4 className="text-2xl font-bold font-headline mb-4 text-primary">Engineering Approach</h4>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I design systems that prioritize modularity, observability, and operational resilience. My engineering process emphasizes clear interface contracts, distributed state management, performance instrumentation, and cloud-aligned deployment strategies to ensure long-term maintainability.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             {principles.map((p, idx) => (
                <div 
                  key={p.title} 
                  className="p-4 rounded-xl bg-card border border-white/5 flex flex-col gap-3"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {p.icon}
                  </div>
                  <h5 className="font-bold font-headline">{p.title}</h5>
                </div>
             ))}
          </div>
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
