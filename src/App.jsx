import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import Community from './components/Community';
import TrainingProtocol from './components/TrainingProtocol';
import SquadActivity from './components/SquadActivity';
import LiveStats from './components/LiveStats';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

const App = () => {
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));

    const progressObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.progress-fill').forEach(bar => {
            bar.style.width = bar.dataset.width + '%';
          });
          progressObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.protocol-card').forEach(c => progressObserver.observe(c));

    return () => {
      io.disconnect();
      progressObserver.disconnect();
    };
  }, []);

  return (
    <div className="bg-background text-white selection:bg-accent selection:text-black">
      <CustomCursor />
      <Navbar />
      <Hero />
      <MarqueeTicker />
      <Community />
      <TrainingProtocol />
      <SquadActivity />
      <LiveStats />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default App;
