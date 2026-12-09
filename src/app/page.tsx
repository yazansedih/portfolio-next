import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { FocusAreas } from "@/components/FocusAreas";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PipelineRail } from "@/components/PipelineRail";
import { Skills } from "@/components/Skills";
import { StitchBand } from "@/components/ui/StitchBand";
import { Teaching } from "@/components/Teaching";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <StitchBand />
      <Header />
      <main className="page">
        <PipelineRail />
        <Hero />
        <FocusAreas />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <Teaching />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
