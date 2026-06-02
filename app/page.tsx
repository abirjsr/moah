import { About } from "@/components/About";
import { Callout } from "@/components/Callout";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Impact } from "@/components/Impact";
import { Services } from "@/components/Services";
import { WaysOfWorking } from "@/components/WaysOfWorking";
import { WhyMoah } from "@/components/WhyMoah";
import { WorkGrid } from "@/components/WorkGrid";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Callout />
        <WorkGrid />
        <Callout compact />
        <Impact />
        <Services />
        <WaysOfWorking />
        <WhyMoah />
      </main>
      <Footer />
    </>
  );
}
