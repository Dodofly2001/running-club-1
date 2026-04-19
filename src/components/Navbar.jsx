import React, { useEffect, useState } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="navbar"
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(10,10,10,0.92)' : 'rgba(14,14,14,0.6)',
        backdropFilter: 'blur(20px)',
        boxShadow: scrolled ? '0 4px 40px rgba(204,255,0,0.04)' : 'none'
      }}
    >
      <div className="flex justify-between items-center px-8 h-20 w-full max-w-[1440px] mx-auto">
        <div className="font-headline text-2xl font-bold tracking-[0.22em] text-accent">BNWRC</div>
        <nav className="hidden md:flex items-center gap-10">
          <a className="nav-link text-accent border-b-2 border-accent pb-1" href="#">TRAINING</a>
          <a className="nav-link text-zinc-400 hover:text-white" href="#">SQUADS</a>
          <a className="nav-link text-zinc-400 hover:text-white" href="#">STATS</a>
          <a className="nav-link text-zinc-400 hover:text-white" href="#">PROTOCOL</a>
        </nav>
        <div className="flex items-center gap-5">
          <div className="hidden lg:flex items-center gap-2">
            <span className="pulse-dot"></span>
            <span className="font-mono text-[10px] tracking-widest text-accent">LIVE SESSION</span>
          </div>
          <button className="cta-btn hidden lg:block !py-2.5 !px-5.5 !text-[0.65rem]">JOIN CLUB</button>
          <span className="material-symbols-outlined text-accent cursor-none">menu</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
