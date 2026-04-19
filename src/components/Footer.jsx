import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-12 border-t border-white/6 bg-black px-8">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="font-headline text-2xl font-bold tracking-[0.4em] text-accent">BNWRC</div>
        <div className="flex flex-wrap justify-center gap-8">
          <a className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-600 hover:text-white transition-colors" href="#">PRIVACY</a>
          <a className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-600 hover:text-white transition-colors" href="#">TERMS</a>
          <a className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-600 hover:text-white transition-colors" href="#">CONTACT</a>
        </div>
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-700">©2024 BNWRC // BEYOND HUMAN LIMITS</div>
      </div>
    </footer>
  );
};

export default Footer;
