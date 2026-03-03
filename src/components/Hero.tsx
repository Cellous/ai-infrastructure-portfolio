
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Background blobs for visual flair */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl space-y-8">
        <div className="space-y-4 animate-fade-in-up">
          <p className="text-primary font-headline tracking-widest text-sm uppercase">AI Systems Architect & Engineer</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            Building the Future of <span className="text-primary">Intelligent</span> Systems.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I specialize in architecting robust AI infrastructures, complex automation workflows, and scalable distributed systems that drive real-world impact.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full group" asChild>
            <Link href="#projects">
              View My Work
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full bg-white/5 border-white/10 hover:bg-white/10" asChild>
            <Link href="#contact">Let's Talk</Link>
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
