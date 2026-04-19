import React from 'react';

const TrainingProtocol = () => {
  return (
    <section className="py-32 px-8 relative bg-[#0a0a0a]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="reveal">
            <span className="font-mono text-[11px] tracking-[0.4em] uppercase mb-3 block text-[#ff7351]">// SYSTEM ARCHITECTURE</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase">TRAINING<br />PROTOCOLS</h2>
          </div>
          <p className="reveal delay-2 text-zinc-500 text-sm max-w-xs leading-relaxed font-mono">
            SELECT YOUR OPERATIVE MODE.<br />EACH PROTOCOL ENGINEERED FOR SPECIFIC PERFORMANCE VECTORS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Protocol 01 */}
          <div className="protocol-card p-8 reveal">
            <div className="flex justify-between items-start mb-8">
              <span className="font-mono text-[10px] tracking-widest text-zinc-600">PROTOCOL_01</span>
              <span className="material-symbols-outlined text-2xl text-accent">bolt</span>
            </div>
            <h3 className="font-headline text-2xl font-bold uppercase mb-3">VELOCITY SURGE</h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8 font-mono">
              High-intensity interval training. 6×800m repeats at 95% VO2max. Minimum 3km warm-up required.
            </p>
            <div className="space-y-3">
              {[
                { label: 'INTENSITY', val: 92 },
                { label: 'ENDURANCE', val: 55 },
                { label: 'RECOVERY', val: 70 }
              ].map(stat => (
                <div key={stat.label}>
                  <div className="flex justify-between font-mono text-[10px] mb-1 text-zinc-600">
                    <span>{stat.label}</span><span className="text-accent">{stat.val}%</span>
                  </div>
                  <div className="progress-track"><div className="progress-fill" data-width={stat.val}></div></div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
              <span className="font-mono text-[10px] text-zinc-600">DURATION: 90 MIN</span>
              <button className="font-mono text-[10px] tracking-widest uppercase text-accent">LOAD →</button>
            </div>
          </div>

          {/* Protocol 02 - Featured */}
          <div className="protocol-card p-8 reveal delay-2 border-accent/20 bg-gradient-to-br from-[#1a1919] to-[#151500]">
            <div className="flex justify-between items-start mb-8">
              <span className="font-mono text-[10px] tracking-widest text-accent">PROTOCOL_02 // FEATURED</span>
              <span className="material-symbols-outlined text-2xl text-accent">diamond</span>
            </div>
            <h3 className="font-headline text-2xl font-bold uppercase mb-3 text-accent">NIGHT OPERATIVE</h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8 font-mono">
              Urban terrain navigation. 21km route through district sectors with squad checkpoints. GPS tracking active.
            </p>
            <div className="space-y-3">
              {[
                { label: 'INTENSITY', val: 68 },
                { label: 'ENDURANCE', val: 96 },
                { label: 'NAVIGATION', val: 88 }
              ].map(stat => (
                <div key={stat.label}>
                  <div className="flex justify-between font-mono text-[10px] mb-1 text-zinc-500">
                    <span>{stat.label}</span><span className="text-accent">{stat.val}%</span>
                  </div>
                  <div className="progress-track"><div className="progress-fill" data-width={stat.val}></div></div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-accent/10 flex justify-between items-center">
              <span className="font-mono text-[10px] text-zinc-500">DURATION: 3–4 HRS</span>
              <button className="font-mono text-[10px] tracking-widest uppercase text-accent">LOAD →</button>
            </div>
          </div>

          {/* Protocol 03 */}
          <div className="protocol-card p-8 reveal delay-4">
            <div className="flex justify-between items-start mb-8">
              <span className="font-mono text-[10px] tracking-widest text-zinc-600">PROTOCOL_03</span>
              <span className="material-symbols-outlined text-2xl text-[#ff7351]">terrain</span>
            </div>
            <h3 className="font-headline text-2xl font-bold uppercase mb-3">THRESHOLD BREAK</h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8 font-mono">
              Lactate threshold long run. Sustained effort at marathon race pace for 25km. Heart rate zone 3–4.
            </p>
            <div className="space-y-3">
              {[
                { label: 'INTENSITY', val: 78 },
                { label: 'ENDURANCE', val: 85 },
                { label: 'MENTAL EDGE', val: 91 }
              ].map(stat => (
                <div key={stat.label}>
                  <div className="flex justify-between font-mono text-[10px] mb-1 text-zinc-600">
                    <span>{stat.label}</span><span className="text-[#ff7351]">{stat.val}%</span>
                  </div>
                  <div className="progress-track"><div className="progress-fill !bg-[#ff7351]" data-width={stat.val}></div></div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
              <span className="font-mono text-[10px] text-zinc-600">DURATION: 2.5 HRS</span>
              <button className="font-mono text-[10px] tracking-widest uppercase text-[#ff7351]">LOAD →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainingProtocol;
