import React, { useEffect } from 'react';

const Community = () => {
  useEffect(() => {
    function animCount(el, target, suffix = '', duration = 1800) {
      const start = performance.now();
      const num = parseInt(target);
      (function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        if (el) el.textContent = Math.round(ease * num).toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
      })(start);
    }

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animCount(document.getElementById('stat-cities'), 18);
          animCount(document.getElementById('stat-captains'), 240);
          animCount(document.getElementById('stat-members'), 10000, '+');
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });

    const statSection = document.querySelector('#stat-cities');
    if (statSection) statsObserver.observe(statSection.closest('section') || statSection);

    return () => statsObserver.disconnect();
  }, []);

  return (
    <section className="py-32 px-8 overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-8 mb-24">
          <div className="reveal">
            <span className="mono text-[11px] tracking-[0.4em] uppercase mb-4 block" style={{ color: 'var(--accent)' }}>// WE ARE MIDNIGHT RUNNERS</span>
            <h2 className="font-headline text-4xl md:text-6xl font-bold uppercase leading-tight">
              CREATING COMMUNITIES THROUGH<br />
              <span style={{ color: 'var(--accent)' }}>HIGH-ENERGY</span> FITNESS EVENTS
            </h2>
          </div>
          <div className="reveal delay-1" style={{ width: '80px', height: '3px', background: '#ff7351' }}></div>
          <p className="reveal delay-2 text-zinc-400 text-lg leading-relaxed max-w-xl">
            Our volunteer-based community creates accessible, social workouts in urban centres around the world. We bridge the gap between enjoying your workout and hanging out with friends. Seasoned runner or just starting out — everyone is invited.
          </p>
          <button className="reveal delay-3 font-headline text-sm tracking-[0.2em] uppercase border px-10 py-4 hover:bg-white hover:text-black transition-all duration-300" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
            FIND AN EVENT IN YOUR CITY
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <div className="flex flex-col items-center text-center px-8 py-12 border-r reveal" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            <span className="font-headline text-7xl font-black stat-num" id="stat-cities">0</span>
            <span className="mono text-[10px] tracking-[0.25em] mt-2 uppercase" style={{ color: 'var(--accent)' }}>CITIES WORLDWIDE</span>
          </div>
          <div className="flex flex-col items-center text-center px-8 py-12 lg:border-r reveal delay-1" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            <span className="font-headline text-7xl font-black stat-num" id="stat-captains">0</span>
            <span className="mono text-[10px] tracking-[0.25em] mt-2 uppercase" style={{ color: 'var(--accent)' }}>CREW CAPTAINS</span>
          </div>
          <div className="flex flex-col items-center text-center px-8 py-12 border-r reveal delay-2" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            <span className="font-headline text-7xl font-black stat-num" id="stat-members">0</span>
            <span className="mono text-[10px] tracking-[0.25em] mt-2 uppercase" style={{ color: 'var(--accent)' }}>ACTIVE MEMBERS</span>
          </div>
          <div className="flex flex-col items-center text-center px-8 py-12 reveal delay-3">
            <span className="font-headline text-7xl font-black">∞</span>
            <span className="mono text-[10px] tracking-[0.25em] mt-2 uppercase" style={{ color: 'var(--accent)' }}>MILES RUN TOGETHER</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
