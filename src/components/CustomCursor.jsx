import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    let mx = 0, my = 0, rx = 0, ry = 0;

    const onMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    };

    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(animRing);
    };

    window.addEventListener('mousemove', onMouseMove);
    const animationFrameId = requestAnimationFrame(animRing);

    const onMouseEnter = () => {
      ring.style.transform = 'translate(-50%,-50%) scale(1.8)';
      ring.style.borderColor = 'var(--accent)';
    };
    const onMouseLeave = () => {
      ring.style.transform = 'translate(-50%,-50%) scale(1)';
    };

    const interactables = document.querySelectorAll('a, button, .protocol-card, .bento-cell');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        id="cursor-dot"
        className="fixed top-0 left-0 z-[9999] w-2 h-2 rounded-full bg-accent pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-[transform] duration-[0.08s] ease-out mix-blend-difference"
      ></div>
      <div
        ref={ringRef}
        id="cursor-ring"
        className="fixed top-0 left-0 z-[9998] w-9 h-9 rounded-full border-[1.5px] border-accent pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-[all] duration-[0.18s] cubic-bezier(0.25,0.46,0.45,0.94) opacity-60"
      ></div>
    </>
  );
};

export default CustomCursor;
