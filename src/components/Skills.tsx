"use client";

import { useEffect, useRef } from "react";
import { Cpu, Code, Cloud, Wrench, Layout } from "lucide-react";

const skillCategories = [
  {
    title: "Systems & Architecture",
    icon: <Cpu className="h-8 w-8 text-primary" />,
    skills: ["Multi-Agent Coordination Design", "API-Oriented System Modeling", "Distributed Systems", "Microservices", "Concurrency Control"],
  },
  {
    title: "Automation & Backend",
    icon: <Code className="h-8 w-8 text-accent" />,
    skills: ["Node.js / TypeScript", "Python / FastAPI", "CI/CD Workflow Design", "Workflow Automation", "API Security"],
  },
  {
    title: "Cloud & Infrastructure",
    icon: <Cloud className="h-8 w-8 text-primary" />,
    skills: ["Infrastructure Automation", "Kubernetes Patterns", "Terraform / IaC", "Logging & Telemetry", "Service Observability"],
  },
  {
    title: "Tools & Technologies",
    icon: <Wrench className="h-8 w-8 text-accent" />,
    skills: ["Redis / Kafka", "PostgreSQL / MongoDB", "Docker / Containers", "Git / GitHub Actions", "gRPC / Protobuf"],
  },
];

export function Skills() {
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
    <section id="skills" ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal-on-scroll">
          <h2 className="text-primary font-headline tracking-wider text-sm uppercase mb-4">Core Engineering Capabilities</h2>
          <h3 className="text-4xl font-bold tracking-tight">Technical Expertise</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-3 reveal-on-scroll p-8 rounded-2xl bg-primary/5 border border-primary/20">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Layout className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h4 className="text-2xl font-bold font-headline mb-3 text-primary">Platform Engineering Focus</h4>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I design and implement modular backend systems and automation workflows that support CI/CD pipelines, container orchestration, infrastructure observability, and scalable cloud deployment strategies. My work emphasizes reliability, performance instrumentation, and reproducible environments.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={category.title}
              className="reveal-on-scroll p-8 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-all duration-300 group"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h4 className="text-xl font-bold mb-6 font-headline">{category.title}</h4>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/60 mr-3" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
