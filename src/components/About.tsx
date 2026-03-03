"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const reveals = sectionRef.current?.querySelectorAll(".reveal-on-scroll");
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const technicalImage = PlaceHolderImages.find(img => img.id === 'technical-abstract')?.imageUrl || "";

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal-on-scroll">
            <h2 className="text-primary font-headline tracking-wider text-sm uppercase mb-4">Professional Identity</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">
              Deterministic behavior for <span className="text-accent">complex</span> cloud systems.
            </h3>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I specialize in building reliable, containerized, and production-ready systems that support modern DevOps and platform engineering environments. My focus is modular system architecture and cloud-native automation.
              </p>
              <p>
                Whether it's designing multi-agent coordination frameworks or optimizing distributed data flows, I focus on deterministic behavior, maintainable system boundaries, and clean execution under operational constraints.
              </p>
              <p>
                "I build systems that are modular, observable, and automation-ready. My approach prioritizes maintainability, performance tuning, and cloud-aligned deployment strategies to ensure long-term architectural stability."
              </p>
            </div>
          </div>

          <div className="relative reveal-on-scroll" style={{ transitionDelay: '200ms' }}>
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-primary/10 rounded-2xl border border-primary/20" />
              <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-secondary/20 flex items-center justify-center p-8">
                <Image
                  src={technicalImage}
                  alt="Distributed Systems Topology"
                  fill
                  className="object-cover opacity-60 mix-blend-overlay"
                  data-ai-hint="network mesh"
                />
                <div className="relative z-10 text-center space-y-4">
                  <div className="text-primary font-headline text-4xl font-bold opacity-20">010101</div>
                  <div className="text-accent font-headline text-lg tracking-widest uppercase opacity-40">Platform Infrastructure</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
