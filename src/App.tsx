import { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import OurBrandPartners from './components/OurBrandPartners';
import Industries from './components/Industries';

function App() {
  const contactRef = useRef<HTMLElement | null>(null);
  const portfolioRef = useRef<HTMLElement | null>(null);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPortfolio = () => {
    portfolioRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="overflow-x-hidden">
      <Header />
      <Hero onStartProjectClick={scrollToContact} onSeeWorkClick={scrollToPortfolio} />
      <OurBrandPartners />
      <About />
      <Services />
      <Portfolio ref={portfolioRef} />
      <Industries />
      <Testimonials />
      <Contact ref={contactRef} />
      <Footer />
    </div>
  );
}

export default App;