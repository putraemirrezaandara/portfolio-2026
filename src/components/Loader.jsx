import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const CURVE = 'M0 502S175 272 500 272s500 230 500 230V0H0Z';
const FLAT = 'M0 2S175 1 500 1s500 1 500 1V0H0Z';

// Intro curtain. Mounted once in Layout, so it plays on the first visit only.
export default function Loader() {
  const ref = useRef(null);

  useGSAP(() => {
    const path = ref.current.querySelector('#svg');
    const tl = gsap.timeline();

    // delay: how long the word "Loading" stays before the curtain lifts.
    tl.to('.loader-wrap-heading .load-text', { delay: 0.8, y: -100, opacity: 0 });
    tl.to(path, { duration: 0.5, attr: { d: CURVE }, ease: 'power2.easeIn' }).to(path, {
      duration: 0.5,
      attr: { d: FLAT },
      ease: 'power2.easeOut',
    });
    tl.to('.loader-wrap', { y: -1500 });
    tl.to('.loader-wrap', { zIndex: -1, display: 'none' });
    tl.from('header', { y: 200 }, '-=1.5');
    tl.from('header .container', { y: 40, opacity: 0, delay: 0.3 }, '-=1.5');
  }, []);

  return (
    <div className="loader-wrap" ref={ref}>
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <path id="svg" d="M0,1005S175,995,500,995s500,5,500,5V0H0Z" />
      </svg>
      <div className="loader-wrap-heading">
        <div className="load-text" aria-label="Loading">
          {'Loading'.split('').map((letter, i) => (
            <span key={i} aria-hidden="true">
              {letter}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
