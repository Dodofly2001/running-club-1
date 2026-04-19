import React from 'react';

const MarqueeTicker = () => {
  return (
    <section className="bg-black border-y border-accent/8 overflow-hidden">
      <div className="marquee-container py-5">
        <div className="marquee-content flex items-center">
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="ticker-item font-mono text-xl font-bold tracking-[0.2em] uppercase text-accent px-6 flex items-center gap-2.5">
                <span className="pulse-dot !w-1.5 !h-1.5"></span> ELITE STATUS: UNLOCKED
              </span>
              <span className="ticker-item font-mono text-xl font-bold tracking-[0.2em] uppercase text-zinc-800 px-6 border-x border-accent/10">// NEXT GLOBAL EVENT: TOKYO //</span>
              <span className="ticker-item font-mono text-xl font-bold tracking-[0.2em] uppercase text-accent px-6">JOIN THE SQUAD //</span>
              <span className="ticker-item font-mono text-xl font-bold tracking-[0.2em] uppercase text-zinc-800 px-6">AVG PACE 04:12 //</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarqueeTicker;
