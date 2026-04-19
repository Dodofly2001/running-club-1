import React from 'react';

const MarqueeTicker = () => {
  return (
    <section style={{ background: '#000', borderTop: '1px solid rgba(204,255,0,0.08)', borderBottom: '1px solid rgba(204,255,0,0.08)' }}>
      <div className="marquee-container py-5">
        <div className="marquee-content flex items-center">
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="ticker-item mono text-xl font-bold tracking-[0.2em] uppercase" style={{ color: 'var(--accent)' }}>
                <span className="pulse-dot" style={{ width: '6px', height: '6px' }}></span> ELITE STATUS: UNLOCKED
              </span>
              <span className="ticker-item mono text-xl font-bold tracking-[0.2em] uppercase text-zinc-800">// NEXT GLOBAL EVENT: TOKYO //</span>
              <span className="ticker-item mono text-xl font-bold tracking-[0.2em] uppercase" style={{ color: 'var(--accent)' }}>JOIN THE SQUAD //</span>
              <span className="ticker-item mono text-xl font-bold tracking-[0.2em] uppercase text-zinc-800">AVG PACE 04:12 //</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarqueeTicker;
