import React, { useEffect, useRef } from 'react';

const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = -Math.random() * 0.5 - 0.1;
        this.size = Math.random() * 1.5 + 0.3;
        this.alpha = Math.random() * 0.4 + 0.05;
        this.life = 1;
        this.decay = Math.random() * 0.003 + 0.001;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        this.life -= this.decay;
        if (this.life <= 0 || this.y < 0) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha * this.life;
        ctx.fillStyle = '#CCFF00';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle());

    let animationFrameId;
    const render = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / 80) * 0.06;
            ctx.strokeStyle = '#CCFF00';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
        particles[i].update();
        particles[i].draw();
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-end justify-start overflow-hidden pt-20 scanlines">
      <canvas ref={canvasRef} id="particle-canvas"></canvas>
      <div className="noise"></div>
      <div className="absolute inset-0 z-0">
        <img src="https://i.pinimg.com/1200x/25/1d/b0/251db0bbc94efa12667516675c668c3a.jpg"
             className="w-full h-full object-cover"
             style={{ filter: 'grayscale(1) brightness(0.45)' }}
             alt="Hero" />
        <div className="glass-hero absolute inset-0 z-10"></div>
      </div>

      <div className="relative z-20 px-8 pb-24 md:pb-36 w-full max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4 mb-8 reveal">
          <span className="pulse-dot"></span>
          <span className="mono text-[10px] tracking-[0.35em] text-zinc-500 uppercase">SYS_STATUS: ONLINE // RUNNERS: 1,247 ACTIVE</span>
        </div>

        <h1 className="font-headline font-bold text-5xl md:text-[7rem] tracking-tight leading-[0.88] uppercase mb-8 reveal delay-1">
          BEYOND<br />
          <span className="glitch" data-text="HUMAN LIMITS" style={{ color: 'var(--accent)' }}>HUMAN LIMITS</span>
        </h1>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mt-10 reveal delay-2">
          <p className="text-zinc-400 text-lg md:text-xl max-w-md leading-relaxed">
            The elite digital-physical running community.<br />Engineered for the 1% who chase the horizon before dawn.
          </p>
          <div className="flex flex-col items-start md:items-end gap-6">
            <button className="cta-btn">START PROTOCOL</button>
            <div className="flex gap-4 items-center">
              <span className="mono text-[10px] tracking-[0.3em] text-zinc-600">LAT: 35.6895° N</span>
              <div style={{ width: '40px', height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
              <span className="mono text-[10px] tracking-[0.3em] text-zinc-600">LON: 139.6917° E</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 right-8 flex flex-col items-center gap-2 reveal delay-4">
          <span className="mono text-[9px] tracking-[0.3em] text-zinc-600 uppercase" style={{ writingMode: 'vertical-rl' }}>SCROLL</span>
          <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom,rgba(204,255,0,0.5),transparent)' }}></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
