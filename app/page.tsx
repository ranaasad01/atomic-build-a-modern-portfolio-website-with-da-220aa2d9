export const dynamic = "force-dynamic";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <main className="bg-[#0f0f0f] text-white">
      {/* Hero — animated intro with CTA buttons and social links */}
      <Hero />

      {/* About — bio, profile photo, stats, and resume download */}
      <About />

      {/* Skills — categorized tech stack with animated progress bars */}
      <Skills />

      {/* Projects — featured cards with live/GitHub links and case study pages */}
      <Projects />

      {/* Contact — validated form with social links */}
      <Contact />
    </main>
  );
}
