import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import PracticeAreas from "./components/PracticeAreas";
import About from "./components/About";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import Team from "./components/Team";
import Ethical from "./components/Ethical";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <PracticeAreas />
        <About />
        <WhyUs />
        <Process />
        <Team />
        <Ethical />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
