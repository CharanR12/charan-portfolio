import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Capabilities from "@/components/sections/Capabilities";
import Marquee from "@/components/sections/Marquee";
import Work from "@/components/sections/Work";
import Impact from "@/components/sections/Impact";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main" className="relative z-10">
      <Hero />
      <Manifesto />
      <Capabilities />
      <Marquee />
      <Work />
      <Impact />
      <About />
      <Contact />
    </main>
  );
}
