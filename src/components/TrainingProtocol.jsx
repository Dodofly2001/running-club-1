import React from 'react';

const TrainingProtocol = () => {
  return (
    <section className="py-32 px-8 relative" style={{ background: 'rgba(10,10,10,1)' }}>
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="reveal">
            <span className="mono text-[11px] tracking-[0.4em] uppercase mb-3 block" style={{ color: '#ff7351' }}>// SYSTEM ARCHITECTURE</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase">TRAINING<br />PROTOCOLS</h2>
          </div>
          <p className="reveal delay-2 text-zinc-500 text-sm max-w-xs leading-relaxed mono">
            SELECT YOUR OPERATIVE MODE.<br />EACH PROTOCOL ENGINEERED FOR SPECIFIC PERFORMANCE VECTORS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* Protocol 01 */}
          <div className="protocol-card p-8 reveal">
            <div className="flex justify-between items-start mb-8">
              <span className="mono text-[10px] tracking-widest text-zinc-600">PROTOCOL_01</span>
              <span className="material-symbols-outlined text-2xl" style={{ color: 'var(--accent)' }}>bolt</span>
            </div>
            <h3 className="font-headline text-2xl font-bold uppercase mb-3">VELOCITY SURGE</h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8 mono">
              High-intensity interval training. 6×800m repeats at 95% VO2max. Minimum 3km warm-up required.
            </p>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mono text-[10px] mb-1 text-zinc-600">
                  <span>INTENSITY</span><span style={{ color: 'var(--accent)' }}>92%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" data-width="92"></div></div>
              </div>
              <div>
                <div className="flex justify-between mono text-[10px] mb-1 text-zinc-600">
                  <span>ENDURANCE</span><span style={{ color: 'var(--accent)' }}>55%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" data-width="55"></div></div>
              </div>
              <div>
                <div className="flex justify-between mono text-[10px] mb-1 text-zinc-600">
                  <span>RECOVERY</span><span style={{ color: 'var(--accent)' }}>70%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" data-width="70"></div></div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t flex justify-between items-center" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <span className="mono text-[10px] text-zinc-600">DURATION: 90 MIN</span>
              <button className="mono text-[10px] tracking-widest uppercase" style={{ color: 'var(--accent)' }}>LOAD →</button>
            </div>
          </div>

          {/* Protocol 02 - Featured */}
          <div className="protocol-card p-8 reveal delay-2" style={{ borderColor: 'rgba(204,255,0,0.2)', background: 'linear-gradient(145deg, #1a1919, #151500)' }}>
            <div className="flex justify-between items-start mb-8">
              <span className="mono text-[10px] tracking-widest" style={{ color: 'var(--accent)' }}>PROTOCOL_02 // FEATURED</span>
              <span className="material-symbols-outlined text-2xl" style={{ color: 'var(--accent)' }}>diamond</span>
            </div>
            <h3 className="font-headline text-2xl font-bold uppercase mb-3" style={{ color: 'var(--accent)' }}>NIGHT OPERATIVE</h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8 mono">
              Urban terrain navigation. 21km route through district sectors with squad checkpoints. GPS tracking active.
            </p>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mono text-[10px] mb-1 text-zinc-500">
                  <span>INTENSITY</span><span style={{ color: 'var(--accent)' }}>68%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" data-width="68"></div></div>
              </div>
              <div>
                <div className="flex justify-between mono text-[10px] mb-1 text-zinc-500">
                  <span>ENDURANCE</span><span style={{ color: 'var(--accent)' }}>96%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" data-width="96"></div></div>
              </div>
              <div>
                <div className="flex justify-between mono text-[10px] mb-1 text-zinc-500">
                  <span>NAVIGATION</span><span style={{ color: 'var(--accent)' }}>88%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" data-width="88"></div></div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t flex justify-between items-center" style={{ borderColor: 'rgba(204,255,0,0.1)' }}>
              <span className="mono text-[10px] text-zinc-500">DURATION: 3–4 HRS</span>
              <button className="mono text-[10px] tracking-widest uppercase" style={{ color: 'var(--accent)' }}>LOAD →</button>
            </div>
          </div>

          {/* Protocol 03 */}
          <div className="protocol-card p-8 reveal delay-4">
            <div className="flex justify-between items-start mb-8">
              <span className="mono text-[10px] tracking-widest text-zinc-600">PROTOCOL_03</span>
              <span className="material-symbols-outlined text-2xl" style={{ color: '#ff7351' }}>terrain</span>
            </div>
            <h3 className="font-headline text-2xl font-bold uppercase mb-3">THRESHOLD BREAK</h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8 mono">
              Lactate threshold long run. Sustained effort at marathon race pace for 25km. Heart rate zone 3–4.
            </p>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mono text-[10px] mb-1 text-zinc-600">
                  <span>INTENSITY</span><span style={{ color: '#ff7351' }}>78%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" data-width="78" style={{ background: '#ff7351' }}></div></div>
              </div>
              <div>
                <div className="flex justify-between mono text-[10px] mb-1 text-zinc-600">
                  <span>ENDURANCE</span><span style={{ color: '#ff7351' }}>85%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" data-width="85" style={{ background: '#ff7351' }}></div></div>
              </div>
              <div>
                <div className="flex justify-between mono text-[10px] mb-1 text-zinc-600">
                  <span>MENTAL EDGE</span><span style={{ color: '#ff7351' }}>91%</span>
                </div>
                <div className="progress-track"><div className="progress-fill" data-width="91" style={{ background: '#ff7351' }}></div></div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t flex justify-between items-center" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <span className="mono text-[10px] text-zinc-600">DURATION: 2.5 HRS</span>
              <button className="mono text-[10px] tracking-widest uppercase" style={{ color: '#ff7351' }}>LOAD →</button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrainingProtocol;
