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

      // smooth: how long the page takes to catch up with the wheel, in seconds. Higher
      // feels floatier; much above 1 starts to feel like the page is lagging behind.
      // Phones and tablets keep their own native scrolling (smoothTouch off, and no
      // normalizeScroll), which is smoother than anything driven from JavaScript.
      const smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: reduceMotion ? 0 : 1,
        smoothTouch: false,
        effects: false,
        ignoreMobileResize: true,
      });

      if (!reduceMotion) {
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 50,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          });
        });
      }

      // Images change the page height as they load; keep the scroll maths in sync.
      // Several images finishing close together share one recalculation, since each
      // one is a pause the visitor can feel while scrolling.
      let refreshTimer;
      const refresh = () => {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
      };
      window.addEventListener('load', refresh);
      const images = gsap.utils.toArray('#smooth-content img');
      images.forEach((img) => img.complete || img.addEventListener('load', refresh, { once: true }));

      return () => {
        clearTimeout(refreshTimer);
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
