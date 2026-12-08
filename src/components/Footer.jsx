import { Link, useLocation } from 'react-router-dom';
import { EMAIL, LOCATION, SOCIALS } from '../data/site.js';
import { scrollToSection } from './SmoothScroll.jsx';

export default function Footer() {
  const { pathname } = useLocation();

  const onWorkClick = (e) => {
    if (pathname === '/' && scrollToSection('#work')) e.preventDefault();
  };

  return (
    <footer className="clean-footer crev">
      <div className="container pb-40 pt-40 ontop">
        <div className="row justify-content-between">
          <div className="col-lg-3">
            <div className="logo md-mb80">
              <span className="fz-30 fw-700">
                Putra<span className="main-color">.</span>
              </span>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="column md-mb50">
              <h6 className="sub-title mb-30">Contact</h6>
              <h6 className="p-color fw-400">{LOCATION}</h6>
              <h6 className="mt-30 mb-15">
                <a href={`mailto:${EMAIL}`} className="underline">
                  <span className="main-color">{EMAIL}</span>
                </a>
              </h6>
            </div>
          </div>

          <div className="col-lg-2">
            <div className="column md-mb50">
              <h6 className="sub-title mb-30">Links</h6>
              <ul className="rest fz-14 opacity-7">
                <li className="mb-15">
                  <Link to="/">Home</Link>
                </li>
                <li className="mb-15">
                  <Link to="/#work" onClick={onWorkClick}>
                    Work
                  </Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-2">
            <div className="column">
              <h6 className="sub-title mb-30">Elsewhere</h6>
              <ul className="rest fz-14 opacity-7">
                {SOCIALS.map((s, i) => (
                  <li key={s.label} className={i < SOCIALS.length - 1 ? 'mb-15' : undefined}>
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-30 pb-30 mt-80 bord-thin-top">
          <div className="text-center">
            <p className="fz-14">© {new Date().getFullYear()} Putra Emirreza Andara. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
