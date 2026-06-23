import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-background text-foreground">
        <Hero />
        <About />
        <Skills />
        
        <section id="experience" className="min-h-screen flex items-center justify-center border-t border-border/50">
          <h2 className="text-4xl font-heading text-primary/50">Experience Section (Coming Soon)</h2>
        </section>
        
        <section id="projects" className="min-h-screen flex items-center justify-center border-t border-border/50">
          <h2 className="text-4xl font-heading text-primary/50">Projects Section (Coming Soon)</h2>
        </section>
        
        <section id="contact" className="min-h-screen flex items-center justify-center border-t border-border/50 bg-primary/5">
          <h2 className="text-4xl font-heading text-primary/50">Contact Section (Coming Soon)</h2>
        </section>
      </main>
    </>
  );
}
