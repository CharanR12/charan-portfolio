import Hero from "@/components/sections/Hero";
import Numbers from "@/components/sections/Numbers";
import Process from "@/components/sections/Process";
import Work from "@/components/sections/Work";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Numbers />
      <Process />
      <Work />
      <About />
      <Contact />
    </main>
  );
}
