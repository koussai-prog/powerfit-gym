import Hero from "../components/Hero";
import Programs from "../components/Programs";
import WhyChooseUs from "../components/WhyChooseUs";
import Trainers from "../components/Trainers";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import BMICalculator from "../components/BMICalculator";
import WorkoutPlanner from "../components/WorkoutPlanner";
function Home() {
  return (
    <main>
      <Hero />
      <Programs />
        <BMICalculator />
        <WorkoutPlanner />
      <WhyChooseUs />
      <Trainers />
      <Pricing />
      <Testimonials />
       <FAQ />
      <CTA />
    </main>
    
  );
}

export default Home;