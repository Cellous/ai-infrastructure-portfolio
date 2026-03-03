"use client";

import { useEffect, useRef } from "react";
import { Briefcase } from "lucide-react";

const engineeringWork = [
  {
    role: "Designed distributed orchestration framework",
    category: "Architecture & Platform",
    description: "Architected a distributed coordination framework with strict state management, concurrency control, and containerized deployment patterns for multi-agent systems.",
  },
  {
    role: "Built distributed monitoring simulation engine",
    category: "Systems & Reliability",
    description: "Developed a high-concurrency simulation environment to stress-test network latency and infrastructure fault tolerance in microservice architectures.",
  },
  {
    role: "Developed modular backend automation workflows",
    category: "Automation & DevOps",
    description: "Engineered reusable workflow engines that automate CI/CD tasks, external API integrations, and internal data pipelines with deep telemetry logging.",
  },
  {
    role: "Built standardized AI testing environments",
    category: "Infrastructure",
    description: "Created standardized Docker-based environments for reproducible testing and CI integration, ensuring consistent performance across cloud nodes.",
  },
];

export function Experience() {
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
    <section id="experience" ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 reveal-on-scroll">
          <h2 className="text-primary font-headline tracking-wider text-sm uppercase mb-4">Professional Engineering Experience</h2>
          <h3 className="text-4xl font-bold tracking-tight">Systems & Automation Projects</h3>
          <p className="text-muted-foreground mt-4 text-lg">Independent Engineering Work</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {engineeringWork.map((item, idx) => (
            <div
              key={item.role}
              className="reveal-on-scroll p-8 rounded-2xl bg-secondary/20 border border-white/5 relative group hover:border-primary/30 transition-all"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="absolute top-8 right-8 text-primary/20 group-hover:text-primary transition-colors">
                <Briefcase className="h-8 w-8" />
              </div>
              <div className="text-accent text-sm font-headline uppercase tracking-widest mb-4">
                {item.category}
              </div>
              <h4 className="text-2xl font-bold font-headline mb-4 pr-12">{item.role}</h4>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
