import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import ServiceAreas from '../components/ServiceAreas';
import WhyChooseUs from '../components/WhyChooseUs';
import Counters from '../components/Counters';
import About from '../components/About';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import ScrollToTop from '../components/ScrollToTop';

export default function Home() {
  return (
    <>
      <SEOHead />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <ServiceAreas />
        <WhyChooseUs />
        <Counters />
        <About />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
