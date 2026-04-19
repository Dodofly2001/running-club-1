import React from 'react';

const Newsletter = () => {
  return (
    <section className="py-32 px-8 relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      {/* decorative line grid */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(204,255,0,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(204,255,0,0.02) 1px,transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }}></div>

      <div className="max-w-[1440px] mx-auto text-center max-w-2xl mx-auto">
        <div className="reveal">
          <span className="mono text-[11px] tracking-[0.4em] uppercase mb-4 block" style={{ color: 'var(--accent)' }}>// UPLINK</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase mb-6">JOIN THE<br />SIGNAL FEED</h2>
          <p className="text-zinc-500 text-sm leading-relaxed mb-10 mono max-w-md mx-auto">
            WEEKLY INTEL: ROUTE DROPS, PACE TARGETS, SQUAD RANKINGS AND NEXT SECTOR DEPLOYMENTS.
          </p>
        </div>
        <div className="reveal delay-2 flex flex-col sm:flex-row gap-0 max-w-lg mx-auto">
          <input type="email" placeholder="YOUR_EMAIL@DOMAIN.IO" />
          <button className="cta-btn sm:w-auto w-full" style={{ borderRadius: 0, whiteSpace: 'nowrap' }}>SUBSCRIBE</button>
        </div>
        <p className="reveal delay-3 mono text-[10px] tracking-widest text-zinc-700 mt-5 uppercase">
          NO SPAM. NO NOISE. ONLY SIGNAL.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
