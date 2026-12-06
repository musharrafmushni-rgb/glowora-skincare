import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeBanner from './components/MarqueeBanner';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="relative overflow-hidden min-h-screen bg-[#1c0710] font-sans text-gray-100 selection:bg-pink-500 selection:text-white">
      <Navbar setIsBookingOpen={setIsBookingOpen} />
      <main>
        <Hero setIsBookingOpen={setIsBookingOpen} />
        <MarqueeBanner />
        <About />
        <Services />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <BookingModal isOpen={isBookingOpen} setIsOpen={setIsBookingOpen} />
    </div>
  );
}

export default App;
