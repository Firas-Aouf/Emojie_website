import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Destinations } from './components/Destinations';
import { Offers } from './components/Offers';
import { Booking } from './components/Booking';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />

      {currentPage === 'home' && (
        <>
          <Hero onNavigate={setCurrentPage} />
          <Destinations />
          <Offers />
          <Testimonials />
        </>
      )}

      {currentPage === 'destinations' && <Destinations showAll />}
      {currentPage === 'offers' && <Offers showAll />}
      {currentPage === 'booking' && <Booking />}

      <Footer />
    </div>
  );
}

export default App;
