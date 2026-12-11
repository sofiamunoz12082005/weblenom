import Intro from "@/components/home/Intro";
import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import Services from "@/components/home/Services";
import Reel from "@/components/home/Reel";
import GalleryTeaser from "@/components/home/GalleryTeaser";
import Closing from "@/components/home/Closing";
import { getInstagramFeed } from "@/lib/instagram";

export default async function Home() {
  const { posts, isDemo } = await getInstagramFeed();
  return (
    <main>
      <Intro />
      <Hero posts={posts} isDemo={isDemo} />
      <Manifesto />
      <Services />
      <Reel />
      <GalleryTeaser />
      <Closing />
    </main>
  );
}
