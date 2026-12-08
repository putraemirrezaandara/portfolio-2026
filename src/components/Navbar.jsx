import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToSection } from './SmoothScroll.jsx';

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the phone menu whenever the page changes.
  useEffect(() => setOpen(false), [pathname]);

  // On the home page, "Work" scrolls to the section. Elsewhere the link goes to
  // /#work and the home page scrolls there once it has opened.
  const onWorkClick = (e) => {
    setOpen(false);
    if (pathname === '/' && scrollToSection('#work')) e.preventDefault();
  };

  return (
    <nav className={`navbar navbar-expand-lg bord blur${scrolled ? ' nav-scroll' : ''}`}>
      <div className="container o-hidden">
        <Link className="logo" to="/" aria-label="Putra Andara — home">
          <span className="fz-22 fw-700">
            Putra<span className="main-color">.</span>
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarSupportedContent"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="icon-bar">
            <i className="fas fa-bars" />
          </span>
        </button>

        <div
          className={`collapse navbar-collapse justify-content-center${open ? ' show' : ''}`}
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                <span className="rolling-text">Home</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/#work" onClick={onWorkClick}>
                <span className="rolling-text">Work</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                <span className="rolling-text">Contact</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="contact-button">
          <Link to="/contact" className="butn butn-sm butn-bg main-colorbg radius-5">
            <span className="text">Let&rsquo;s contact</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
