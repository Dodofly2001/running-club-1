import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-12 border-t px-8" style={{ borderColor: 'rgba(255,255,255,0.06)', background: '#000' }}>
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="font-headline text-2xl font-bold tracking-[0.4em]" style={{ color: 'var(--accent)' }}>BNWRC</div>
        <div className="flex flex-wrap justify-center gap-8">
          <a className="mono text-[10px] tracking-[0.2em] uppercase text-zinc-600 hover:text-white transition-colors" href="#">PRIVACY</a>
          <a className="mono text-[10px] tracking-[0.2em] uppercase text-zinc-600 hover:text-white transition-colors" href="#">TERMS</a>
          <a className="mono text-[10px] tracking-[0.2em] uppercase text-zinc-600 hover:text-white transition-colors" href="#">CONTACT</a>
        </div>
        <div className="mono text-[10px] tracking-[0.2em] uppercase text-zinc-700">©2024 BNWRC // BEYOND HUMAN LIMITS</div>
      </div>
    </footer>
  );
};

export default Footer;
