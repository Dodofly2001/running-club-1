import React from 'react';

const LiveStats = () => {
  return (
    <section className="py-24" style={{ background: '#090909', borderTop: '1px solid rgba(204,255,0,0.06)' }}>
      <div className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col gap-2 reveal">
          <span className="font-headline text-6xl font-black">128.4K</span>
          <span className="mono tracking-[0.3em] text-xs uppercase" style={{ color: 'var(--accent)' }}>GLOBAL KM CLIMBED</span>
        </div>
        <div className="flex flex-col gap-2 reveal delay-2">
          <span className="font-headline text-6xl font-black">04:12</span>
          <span className="mono tracking-[0.3em] text-xs uppercase" style={{ color: 'var(--accent)' }}>AVG SQUAD PACE</span>
        </div>
        <div className="flex flex-col gap-2 reveal delay-4">
          <span className="font-headline text-6xl font-black">52</span>
          <span className="mono tracking-[0.3em] text-xs uppercase" style={{ color: 'var(--accent)' }}>ACTIVE SECTORS</span>
        </div>
      </div>
    </section>
  );
};

export default LiveStats;
