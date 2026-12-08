import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { useGSAP } from '@gsap/react';

// Scroll to a section, leaving room for the fixed menu bar.
export function scrollToSection(selector, smooth = true) {
  const target = document.querySelector(selector);
  if (!target) return false;
  const smoother = ScrollSmoother.get();
  if (smoother) smoother.scrollTo(target, smooth, 'top 90px');
  else target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  return true;
}

// Wraps a page in GSAP's smooth scrolling and fades in anything marked data-reveal.
export default function SmoothScroll({ children }) {
  const wrapper = useRef(null);
  const { hash, key } = useLocation();

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      window.scrollTo(0, 0);

      const smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: reduceMotion ? 0 : 1.6,
        smoothTouch: 0.1,
        effects: !reduceMotion,
        normalizeScroll: true,
        ignoreMobileResize: true,
      });

      if (!reduceMotion) {
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 70,
            opacity: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          });
        });
      }

      // Images change the page height as they load; keep the scroll maths in sync.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      const images = gsap.utils.toArray('#smooth-content img');
      images.forEach((img) => img.complete || img.addEventListener('load', refresh, { once: true }));

      return () => {
        window.removeEventListener('load', refresh);
        images.forEach((img) => img.removeEventListener('load', refresh));
        smoother.kill();
      };
    },
    { scope: wrapper }
  );

  // Arriving with an address like /#work: go to that section. A link to the page
  // we are already on (Home while on Home) goes back to the top instead.
  useEffect(() => {
    if (!hash) {
      if (window.scrollY > 0) ScrollSmoother.get()?.scrollTo(0, true);
      return undefined;
    }
    const go = () => scrollToSection(hash);
    if (document.readyState === 'complete') {
      const id = setTimeout(go, 150);
      return () => clearTimeout(id);
    }
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, [hash, key]);

  return (
    <div id="smooth-wrapper" ref={wrapper}>
      <div id="smooth-content">{children}</div>
    </div>
  );
}
