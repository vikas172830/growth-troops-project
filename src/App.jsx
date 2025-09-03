import Navbar from "./components/Navbar";
import JobsSection from "./components/JobsSection";
import WhyUs from "./components/WhyUs";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Hero from "./components/hero";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <JobsSection />
      <WhyUs />
      <FAQ />
      <Footer />
    </>
  );
}
