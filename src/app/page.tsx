import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { WorkGrid } from "@/components/WorkGrid";
import { About } from "@/components/About";
import { HowIWork } from "@/components/HowIWork";
import { Tools } from "@/components/Tools";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SocialProof />
        <WorkGrid />
        <About />
        <HowIWork />
        <Tools />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
