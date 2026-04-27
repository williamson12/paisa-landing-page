import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProblemSection } from "@/components/ProblemSection";
import { FeaturesBento } from "@/components/FeaturesBento";
import { ComparisonSection } from "@/components/ComparisonSection";
import { Testimonials } from "@/components/Testimonials";
import { EmailCTA } from "@/components/EmailCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-black overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <ComparisonSection />
        <FeaturesBento />
        <Testimonials />
        <EmailCTA />
      </main>
      <Footer />
    </div>
  );
}
