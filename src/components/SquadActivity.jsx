import React from 'react';

const SquadActivity = () => {
  return (
    <section className="py-32 px-8 max-w-[1440px] mx-auto">
      <div className="flex justify-between items-baseline mb-16">
        <div className="reveal">
          <span className="mono text-[11px] tracking-[0.4em] uppercase mb-4 block" style={{ color: 'var(--accent)' }}>// FIELD DATA</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase">SQUAD ACTIVITY</h2>
        </div>
        <div className="hidden md:block reveal">
          <button className="font-headline text-sm tracking-widest uppercase border-b pb-1 transition-colors hover:text-white text-zinc-400" style={{ borderColor: 'var(--accent)' }}>VIEW GLOBAL FEED</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:h-[800px]">
        <div className="md:col-span-2 md:row-span-2 relative bento-cell overflow-hidden bg-zinc-900 reveal">
          <img src="https://i.pinimg.com/736x/62/de/c2/62dec296a126e302f8a0713e6760d105.jpg"
               className="bento-img w-full h-full object-cover" style={{ filter: 'grayscale(1) brightness(0.7)' }} alt="Squad activity" />
          <div className="absolute bottom-0 left-0 p-8 w-full" style={{ background: 'linear-gradient(to top,rgba(0,0,0,0.85),transparent)' }}>
            <p className="font-headline text-xl">DISTRICT 07 // INTERCEPT</p>
            <p className="mono text-xs tracking-widest mt-2" style={{ color: 'var(--accent)' }}>@VECTOR_RUNNER</p>
          </div>
        </div>
        <div className="md:col-span-1 md:row-span-2 relative bento-cell overflow-hidden bg-zinc-900 reveal delay-1">
          <img src="https://i.pinimg.com/1200x/80/4b/8c/804b8c77ddc07be8bcc3a65f962bdf2e.jpg"
               className="bento-img w-full h-full object-cover" style={{ filter: 'grayscale(1) brightness(0.45)' }} alt="Squad activity" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 hover:opacity-100">
            <span className="material-symbols-outlined text-5xl" style={{ color: 'var(--accent)' }}>visibility</span>
          </div>
        </div>
        <div className="relative bento-cell overflow-hidden bg-zinc-900 h-[300px] md:h-auto reveal delay-2">
          <img src="https://i.pinimg.com/1200x/30/33/7f/30337fb0215468621930fd0873d4d005.jpg"
               className="bento-img w-full h-full object-cover" style={{ filter: 'grayscale(1)' }} alt="Squad activity" />
          <div className="absolute top-4 right-4 px-2 py-1" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
            <span className="mono text-[10px] tracking-widest" style={{ color: 'var(--accent)' }}>05:42 AM</span>
          </div>
        </div>
        <div className="relative bento-cell overflow-hidden bg-zinc-900 h-[300px] md:h-auto reveal delay-3">
          <img src="https://i.pinimg.com/1200x/4f/80/08/4f80080f65c82fc837d78773e59357ac.jpg"
               className="bento-img w-full h-full object-cover" style={{ filter: 'grayscale(1) brightness(0.7)' }} alt="Squad activity" />
        </div>
      </div>
    </section>
  );
};

export default SquadActivity;
