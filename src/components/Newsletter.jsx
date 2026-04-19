import React from 'react';

const Newsletter = () => {
  return (
    <section className="py-32 px-8 relative overflow-hidden bg-background">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(204,255,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(204,255,0,0.02) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      ></div>

      <div className="max-w-[1440px] mx-auto text-center max-w-2xl">
        <div className="reveal">
          <span className="font-mono text-[11px] tracking-[0.4em] uppercase mb-4 block text-accent">// UPLINK</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase mb-6">JOIN THE<br />SIGNAL FEED</h2>
          <p className="text-zinc-500 text-sm leading-relaxed mb-10 font-mono max-w-md mx-auto">
            WEEKLY INTEL: ROUTE DROPS, PACE TARGETS, SQUAD RANKINGS AND NEXT SECTOR DEPLOYMENTS.
          </p>
        </div>
        <div className="reveal delay-2 flex flex-col sm:flex-row gap-0 max-w-lg mx-auto">
          <input type="email" placeholder="YOUR_EMAIL@DOMAIN.IO" className="bg-white/4 border border-accent/20 text-white p-3.5 font-mono text-[0.8rem] outline-none focus:border-accent transition-all w-full" />
          <button className="cta-btn sm:w-auto w-full !rounded-none whitespace-nowrap">SUBSCRIBE</button>
        </div>
        <p className="reveal delay-3 font-mono text-[10px] tracking-widest text-zinc-700 mt-5 uppercase">
          NO SPAM. NO NOISE. ONLY SIGNAL.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
