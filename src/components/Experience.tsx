
"use client";

import { useEffect, useRef } from "react";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Senior AI Systems Engineer",
    company: "NeuralFlow Technologies",
    period: "2022 - Present",
    description: "Leading the architecture of distributed AI training pipelines and real-time inference systems. Reduced latency by 45% using optimized GPU allocation strategies.",
  },
  {
    role: "Backend Infrastructure Developer",
    company: "CloudSync Solutions",
    period: "2020 - 2022",
    description: "Designed and implemented scalable microservices handling 10M+ daily requests. Developed automated disaster recovery protocols and CI/CD enhancements.",
  },
  {
    role: "Software Engineering Intern",
    company: "DataKernel Inc.",
    period: "2019 - 2020",
    description: "Assisted in building data visualization tools for large-scale enterprise data warehouses and improved query efficiency across SQL/NoSQL databases.",
  },
];

const education = [
  {
    degree: "M.S. in Computer Science (AI Specialization)",
    school: "Tech Institute of Excellence",
    period: "2018 - 2020",
  },
  {
    degree: "B.S. in Software Engineering",
    school: "Global State University",
    period: "2014 - 2018",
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <div className="mb-12 reveal-on-scroll">
              <h2 className="text-primary font-headline tracking-wider text-sm uppercase mb-4">Professional Path</h2>
              <h3 className="text-4xl font-bold tracking-tight">Work Experience</h3>
            </div>
            <div className="space-y-8">
              {experiences.map((exp, idx) => (
                <div
                  key={exp.role}
                  className="reveal-on-scroll relative pl-8 border-l border-white/10"
                  style={{ transitionDelay: `${idx * 150}ms` }}
                >
                  <div className="absolute left-[-5px] top-1 h-[10px] w-[10px] rounded-full bg-primary" />
                  <div className="flex items-center text-accent text-sm mb-2">
                    <Calendar className="h-4 w-4 mr-2" />
                    {exp.period}
                  </div>
                  <h4 className="text-xl font-bold font-headline">{exp.role}</h4>
                  <p className="text-primary font-medium mb-4">{exp.company}</p>
                  <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-12 reveal-on-scroll">
              <h2 className="text-accent font-headline tracking-wider text-sm uppercase mb-4">Foundational Learning</h2>
              <h3 className="text-4xl font-bold tracking-tight">Education</h3>
            </div>
            <div className="space-y-8">
              {education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className="reveal-on-scroll p-6 rounded-2xl bg-secondary/20 border border-white/5"
                  style={{ transitionDelay: `${idx * 150}ms` }}
                >
                  <div className="flex items-center mb-4">
                    <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center mr-4">
                      <GraduationCap className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <div className="text-muted-foreground text-sm">{edu.period}</div>
                      <h4 className="text-lg font-bold font-headline">{edu.degree}</h4>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{edu.school}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
