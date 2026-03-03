
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { TechnicalApproach } from "@/components/TechnicalApproach";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      
      <div className="relative z-10">
        <Hero />
        
        <div className="bg-background">
          <About />
          <Skills />
          <Experience />
          <Projects />
          <TechnicalApproach />
          <Contact />
        </div>
      </div>

      <footer className="py-12 border-t border-white/5 bg-background text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-muted-foreground font-headline text-sm tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Marcellous AI Systems. All rights reserved.
          </p>
          <div className="mt-4 flex items-center justify-center space-x-4 text-xs text-muted-foreground/50">
            <span>Systems Engineering</span>
            <span>&bull;</span>
            <span>AI Architecture</span>
            <span>&bull;</span>
            <span>Automation</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
