
"use client";

import { useEffect, useRef } from "react";
import { Cpu, Code, Cloud, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Systems & Architecture",
    icon: <Cpu className="h-8 w-8 text-primary" />,
    skills: ["Multi-Agent Coordination Design", "API-Oriented System Modeling", "Distributed Systems", "Microservices", "System Design"],
  },
  {
    title: "Automation & Backend",
    icon: <Code className="h-8 w-8 text-accent" />,
    skills: ["Node.js / TypeScript", "Python / FastApi", "CI/CD Pipelines", "Workflow Automation", "API Security"],
  },
  {
    title: "Cloud & Infrastructure",
    icon: <Cloud className="h-8 w-8 text-primary" />,
    skills: ["AWS / GCP / Azure", "Kubernetes", "Docker / Containers", "Terraform / IaC", "Serverless"],
  },
  {
    title: "Tools & Technologies",
    icon: <Wrench className="h-8 w-8 text-accent" />,
    skills: ["Redis / Kafka", "PostgreSQL / MongoDB", "PyTorch / TensorFlow", "Git / GitHub Actions", "GraphQL"],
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
          <h2 className="text-primary font-headline tracking-wider text-sm uppercase mb-4">Engineering Capabilities</h2>
          <h3 className="text-4xl font-bold tracking-tight">Core Technical Expertise</h3>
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
