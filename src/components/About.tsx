
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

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

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal-on-scroll">
            <h2 className="text-primary font-headline tracking-wider text-sm uppercase mb-4">The Professional Identity</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">
              Bridging the gap between <span className="text-accent">human intuition</span> and machine intelligence.
            </h3>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Hello, I'm Marcellous. With a deep focus on AI Systems and Architecture, I thrive at the intersection of backend engineering and cutting-edge machine learning.
              </p>
              <p>
                My approach combines the rigor of classical software engineering with the adaptability required for modern AI applications. Whether it's optimizing a distributed model pipeline or designing a zero-latency automation engine, I build for scale, performance, and reliability.
              </p>
              <p>
                Outside of coding, I'm passionate about researching cloud infrastructure paradigms and sharing knowledge about technical systems that last.
              </p>
            </div>
          </div>

          <div className="relative reveal-on-scroll" style={{ transitionDelay: '200ms' }}>
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl transform rotate-3" />
              <div className="absolute inset-0 bg-accent/20 rounded-2xl transform -rotate-3" />
              <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/marcellous/600/600"
                  alt="Marcellous Profile"
                  fill
                  className="object-cover"
                  data-ai-hint="professional portrait"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
