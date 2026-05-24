import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import EditorsNote from "@/components/EditorsNote";
import Stories from "@/components/Stories";
import Issues from "@/components/Issues";
import Marquee from "@/components/Marquee";
import Contributors from "@/components/Contributors";
import Subscribe from "@/components/Subscribe";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-grow">
        <Hero />
        <EditorsNote />
        <Stories />
        <Issues />
        <Marquee />
        <Contributors />
        <Subscribe />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
