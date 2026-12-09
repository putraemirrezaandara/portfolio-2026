import { useEffect, useRef } from 'react';

// Round "back to top" button whose ring fills as the page is scrolled.
export default function ProgressScroll() {
  const wrapRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    const length = path.getTotalLength();

    path.style.transition = 'none';
    path.style.strokeDasharray = `${length} ${length}`;
    path.style.strokeDashoffset = length;
    path.getBoundingClientRect();

    // Redrawn at most once per screen refresh, not once per scroll event.
    let frame = 0;
    const draw = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      path.style.strokeDashoffset = length - progress * length;
      wrap.classList.toggle('active-progress', window.scrollY > 150);
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
    };
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div
      ref={wrapRef}
      className="progress-wrap cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label="Back to top"
      onClick={toTop}
      onKeyDown={(e) => e.key === 'Enter' && toTop()}
    >
      <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
        <path ref={pathRef} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
      </svg>
    </div>
  );
}
