import { useEffect, useRef } from 'react';

// Custom dot cursor. Listeners sit on the document, so links that appear later
// (after moving to another page) are picked up automatically.
export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const cursor = ref.current;

    // Phones and tablets have no mouse, so there is nothing to follow.
    // (The dot itself is hidden there in overrides.css.)
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return undefined;

    // The dot is moved with "translate", which the browser can do without redoing the
    // page layout, and at most once per screen refresh however fast the mouse reports.
    let x = 0;
    let y = 0;
    let frame = 0;
    const place = () => {
      frame = 0;
      cursor.style.translate = `${x}px ${y}px`;
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(place);

      const target = e.target instanceof Element ? e.target : null;
      cursor.classList.toggle('cursor-active', Boolean(target && target.closest('a, .cursor-pointer')));

      // "Magnetic" circle on the View Work buttons
      const magnet = target && target.closest('.hover-this');
      const anim = magnet && magnet.querySelector('.hover-anim');
      if (anim) {
        const rect = magnet.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 50 - 25;
        const y = ((e.clientY - rect.top) / rect.height) * 50 - 25;
        anim.style.transform = `translate(${x}px, ${y}px)`;
      }
    };

    const onOut = (e) => {
      const magnet = e.target instanceof Element ? e.target.closest('.hover-this') : null;
      if (magnet && !magnet.contains(e.relatedTarget)) {
        const anim = magnet.querySelector('.hover-anim');
        if (anim) anim.style.transform = '';
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseout', onOut);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
