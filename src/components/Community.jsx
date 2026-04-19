import React, { useEffect, useRef } from 'react';

const Community = () => {
  const statCitiesRef = useRef(null);
  const statCaptainsRef = useRef(null);
  const statMembersRef = useRef(null);

  const animCount = (el, target, suffix = '', duration = 1800) => {
    let start = null;
    const num = parseInt(target);
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * num).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animCount(statCitiesRef.current, 18);
          animCount(statCaptainsRef.current, 240);
          animCount(statMembersRef.current, 10000, '+');
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    if (statCitiesRef.current) observer.observe(statCitiesRef.current.closest('section'));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-32 px-8 overflow-hidden bg-background">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-8 mb-24">
          <div className="reveal">
            <span className="font-mono text-[11px] tracking-[0.4em] uppercase mb-4 block text-accent">// WE ARE MIDNIGHT RUNNERS</span>
            <h2 className="font-headline text-4xl md:text-6xl font-bold uppercase leading-tight">
              CREATING COMMUNITIES THROUGH<br />
              <span className="text-accent">HIGH-ENERGY</span> FITNESS EVENTS
            </h2>
          </div>
          <div className="reveal delay-1 w-20 h-0.75 bg-[#ff7351]"></div>
          <p className="reveal delay-2 text-zinc-400 text-lg leading-relaxed max-w-xl">
            Our volunteer-based community creates accessible, social workouts in urban centres around the world. We bridge the gap between enjoying your workout and hanging out with friends. Seasoned runner or just starting out — everyone is invited.
          </p>
          <button className="reveal delay-3 font-headline text-sm tracking-[0.2em] uppercase border border-white/20 px-10 py-4 hover:bg-white hover:text-black transition-all duration-300">
            FIND AN EVENT IN YOUR CITY
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border-t border-white/7">
          <div className="flex flex-col items-center text-center px-8 py-12 reveal border-r border-white/7">
            <span ref={statCitiesRef} className="font-headline text-7xl font-black">0</span>
            <span className="font-mono text-[10px] tracking-[0.25em] mt-2 uppercase text-accent">CITIES WORLDWIDE</span>
          </div>
          <div className="flex flex-col items-center text-center px-8 py-12 reveal delay-1 lg:border-r border-white/7">
            <span ref={statCaptainsRef} className="font-headline text-7xl font-black">0</span>
            <span className="font-mono text-[10px] tracking-[0.25em] mt-2 uppercase text-accent">CREW CAPTAINS</span>
          </div>
          <div className="flex flex-col items-center text-center px-8 py-12 reveal delay-2 border-r border-white/7">
            <span ref={statMembersRef} className="font-headline text-7xl font-black">0</span>
            <span className="font-mono text-[10px] tracking-[0.25em] mt-2 uppercase text-accent">ACTIVE MEMBERS</span>
          </div>
          <div className="flex flex-col items-center text-center px-8 py-12 reveal delay-3">
            <span className="font-headline text-7xl font-black">∞</span>
            <span className="font-mono text-[10px] tracking-[0.25em] mt-2 uppercase text-accent">MILES RUN TOGETHER</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
