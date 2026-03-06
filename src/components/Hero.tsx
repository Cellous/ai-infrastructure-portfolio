
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl space-y-8">
        <div className="space-y-4 animate-fade-in-up">
          <p className="text-primary font-headline tracking-widest text-sm uppercase">AI Systems Infrastructure & LLM Platform Engineer</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            AI Systems Infrastructure & <span className="text-primary">LLM Platform</span> Engineer.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Designing scalable AI infrastructure, retrieval pipelines, and observability-first LLM systems engineered for deterministic execution and production reliability.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full group" asChild>
            <Link href="#projects">
              View Technical Work
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full bg-white/5 border-white/10 hover:bg-white/10" asChild>
            <Link href="#contact">Discuss Platform Collaboration</Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 animate-bounce">
        <Link href="#about">
          <ChevronDown className="h-8 w-8 text-muted-foreground hover:text-primary transition-colors" />
        </Link>
      </div>
    </section>
  );
}
