
"use client";

import { useEffect, useRef } from "react";
import { Search, Layers, ShieldCheck, Zap, Server, Database, Activity, Cpu } from "lucide-react";

const principles = [
  {
    title: "Inference Latency Optimization",
    description: "Constant tuning of model serving layers to minimize time-to-first-token and optimize overall inference throughput.",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "Retrieval Efficiency",
    description: "Engineering high-performance Vector search and indexing strategies to ensure retrieval relevance at scale.",
    icon: <Database className="h-6 w-6" />,
  },
  {
    title: "AI Runtime Observability",
    description: "Implementing deep telemetry across LLM runtime layers to track token usage, cost, and system performance.",
    icon: <Search className="h-6 w-6" />,
  },
  {
    title: "Cost-Aware Scaling",
    description: "Architecting resource allocation strategies that balance model performance with operational cloud expenditure.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
];

const archLayers = [
  { name: "Client Layer", icon: <Server className="h-5 w-5" />, color: "bg-primary/20 text-primary" },
  { name: "API Gateway", icon: <Activity className="h-5 w-5" />, color: "bg-accent/20 text-accent" },
  { name: "Inference Layer", icon: <Cpu className="h-5 w-5" />, color: "bg-primary/20 text-primary" },
  { name: "Vector Store", icon: <Database className="h-5 w-5" />, color: "bg-accent/20 text-accent" },
  { name: "Observability Stack", icon: <Search className="h-5 w-5" />, color: "bg-primary/20 text-primary" },
  { name: "Autoscaling Controller", icon: <Layers className="h-5 w-5" />, color: "bg-accent/20 text-accent" },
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 reveal-on-scroll">
          <div className="p-8 rounded-2xl bg-secondary/10 border border-white/5">
            <h4 className="text-2xl font-bold font-headline mb-4 text-primary">Engineering Philosophy</h4>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I design systems that prioritize modularity, observability, and operational resilience within the AI stack. My engineering process emphasizes clear interface contracts, distributed state management, performance instrumentation, and cloud-aligned deployment strategies.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             {principles.map((p, idx) => (
                <div 
                  key={p.title} 
                  className="p-6 rounded-xl bg-card border border-white/5 flex flex-col gap-3 group hover:border-primary/50 transition-all"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    {p.icon}
                  </div>
                  <h5 className="font-bold font-headline text-lg">{p.title}</h5>
                </div>
             ))}
          </div>
        </div>

        {/* AI System Architecture Overview */}
        <div className="reveal-on-scroll">
          <div className="text-center mb-12">
            <h4 className="text-3xl font-bold font-headline mb-4">AI System Architecture Overview</h4>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A high-level view of my typical platform architecture for distributed AI applications and LLM orchestration.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {archLayers.map((layer, idx) => (
              <div 
                key={layer.name}
                className="flex flex-col items-center justify-center p-6 rounded-2xl border border-white/5 bg-secondary/20 group hover:border-primary/30 transition-all"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-4 ${layer.color}`}>
                  {layer.icon}
                </div>
                <span className="text-sm font-headline font-bold text-center">{layer.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
             <div className="max-w-3xl w-full p-6 rounded-2xl bg-primary/5 border border-primary/20 text-center text-muted-foreground italic">
                "Deterministic execution is the baseline for production AI systems. Without strict observability and architectural boundaries, the cost of scale becomes unpredictable."
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
