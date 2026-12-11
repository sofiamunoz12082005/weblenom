import Intro from "@/components/home/Intro";
import Hero from "@/components/home/Hero";
import InstagramSection from "@/components/home/InstagramSection";
import Manifesto from "@/components/home/Manifesto";
import Services from "@/components/home/Services";
import SectorsMarquee from "@/components/home/SectorsMarquee";
import Reel from "@/components/home/Reel";
import GalleryTeaser from "@/components/home/GalleryTeaser";
import Closing from "@/components/home/Closing";

export default function Home() {
  return (
    <main>
      <Intro />
      <Hero />
      <InstagramSection />
      <Manifesto />
      <Services />
      <SectorsMarquee />
      <Reel />
      <GalleryTeaser />
      <Closing />
    </main>
  );
}
