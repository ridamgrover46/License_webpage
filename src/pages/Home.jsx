import HeroSection from "../components/HeroSection";
import Services from "../components/Services";
// import Pricing from "../components/Pricing";
import Contact from "./Contact";
import About from "./About";
import Lessons from "./Lessons";

export default function Home() {
  return (
    <>
      <HeroSection />
      
     
      <Lessons />
      <Services />
      {/* <Pricing /> */}
     
      <About />
      <Contact />
    </>
  );
}
