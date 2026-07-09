import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import PredictionForm from "../components/PredictionForm";
import Footer from "../components/Footer";
import Features from "../components/Features";
import ModelPerformance from "../components/ModelPerformance";
import HowItWorks from "../components/HowItWorks";
import Stats from "../components/Stats";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <PredictionForm />
      <Features />
      <ModelPerformance />
      <HowItWorks />
      <Footer />
    </>
  );
}

export default Home;