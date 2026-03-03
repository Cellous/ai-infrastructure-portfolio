
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const projects = [
  {
    title: "AI Automation Hub",
    description: "A comprehensive platform for orchestrating complex AI workflows using custom LLM agents and multi-cloud serverless functions.",
    image: PlaceHolderImages.find(img => img.id === 'project-ai-automation')?.imageUrl || "",
    tags: ["TypeScript", "Python", "Docker", "AWS"],
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "Distributed Monitoring Engine",
    description: "High-performance monitoring system for distributed microservices architecture, providing real-time telemetry and anomaly detection.",
    image: PlaceHolderImages.find(img => img.id === 'project-distributed-systems')?.imageUrl || "",
    tags: ["Go", "Redis", "Prometheus", "Kafka"],
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "NLP Content Intelligence",
    description: "Advanced natural language processing engine that analyzes large volumes of text for sentiment, entities, and semantic relationships.",
    image: PlaceHolderImages.find(img => img.id === 'project-nlp-engine')?.imageUrl || "",
    tags: ["PyTorch", "FastAPI", "MongoDB", "ElasticSearch"],
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "Cloud Scale Optimizer",
    description: "Intelligent autoscaling tool that uses predictive modeling to optimize cloud resource consumption and reduce costs by up to 30%.",
    image: PlaceHolderImages.find(img => img.id === 'project-cloud-infra')?.imageUrl || "",
    tags: ["Kubernetes", "Terraform", "Node.js", "GCP"],
    demoLink: "#",
    githubLink: "#",
  },
];

export function Projects() {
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
    <section id="projects" ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 reveal-on-scroll">
          <div>
            <h2 className="text-primary font-headline tracking-wider text-sm uppercase mb-4">Portfolio Showcase</h2>
            <h3 className="text-4xl font-bold tracking-tight">Recent Projects</h3>
          </div>
          <Link href="#" className="mt-4 md:mt-0 text-primary hover:text-accent font-medium flex items-center transition-colors">
            View All Projects <ExternalLink className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <Card
              key={project.title}
              className="reveal-on-scroll bg-card overflow-hidden border-white/5 hover:border-primary/30 transition-all duration-500 group"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Link href={project.demoLink} className="p-3 bg-primary rounded-full hover:bg-primary/80 transition-colors">
                    <ExternalLink className="h-6 w-6 text-white" />
                  </Link>
                  <Link href={project.githubLink} className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors">
                    <Github className="h-6 w-6 text-white" />
                  </Link>
                </div>
              </div>
              <CardContent className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-white/5 border-white/10 text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-2xl font-bold mb-4 font-headline">{project.title}</h4>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
