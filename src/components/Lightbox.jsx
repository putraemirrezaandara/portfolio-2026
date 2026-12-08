import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

const LightboxContext = createContext(() => {});

export const useLightbox = () => useContext(LightboxContext);

// Full-screen image viewer. Any component can open it with useLightbox()({ src, title }).
export function LightboxProvider({ children }) {
  const [image, setImage] = useState(null);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  const open = useCallback((next) => {
    lastFocus.current = document.activeElement;
    setImage(next);
  }, []);

  const close = useCallback(() => setImage(null), []);

  useEffect(() => {
    if (!image) return undefined;

    const smoother = ScrollSmoother.get();
    if (smoother) smoother.paused(true);
    closeRef.current?.focus();

    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      if (smoother) smoother.paused(false);
      if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
    };
  }, [image, close]);

  return (
    <LightboxContext.Provider value={open}>
      {children}
      {image && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.title || 'Image'} onClick={close}>
          <button ref={closeRef} type="button" className="lightbox-close" aria-label="Close" onClick={close}>
            <span className="ti-close" />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={image.src} alt={image.title || ''} />
            {image.title && <figcaption>{image.title}</figcaption>}
          </figure>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
