import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Packages from "./components/Packages";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import BaliPlan from "./components/BaliPlan";

export default function Home() {
  return (
    <main className="space-y-16 pb-16">
      <section className="mx-auto max-w-6xl px-6">
        <Hero />
      </section>
      <Destinations />
      <Packages />
      <WhyChooseUs />
      <BaliPlan />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}
