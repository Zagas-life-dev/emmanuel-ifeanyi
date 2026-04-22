import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Channels from "@/components/Channels";
import VideoGrid from "@/components/VideoGrid";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Channels />
        <VideoGrid />
        <About />
      </main>
      <Footer />
    </>
  );
}
