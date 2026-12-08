import { Link } from 'react-router-dom';
import { EMAIL, EXPERIENCE, LOCATION, ROLE } from '../../data/site.js';

export default function Hero() {
  return (
    <header
      className="header-personal valign bg-img"
      style={{ backgroundImage: "url('/assets/imgs/header/p0.jpg')" }}
      data-overlay-dark="2"
    >
      <div className="container ontop">
        <div className="row">
          <div className="col-lg-7">
            <div className="caption">
              <h6 className="mb-15">Hello there!</h6>
              <h1 className="fw-700 mb-10">
                I&rsquo;m Putra Emirreza <span className="main-color">Andara</span>
              </h1>
              <h3>{ROLE}</h3>
              <div className="row">
                <div className="col-lg-9">
                  <div className="text mt-30">
                    <p>
                      {EXPERIENCE} designing digital products — from user flows and UI design to 300+ 3D assets for
                      web and marketing.
                    </p>
                  </div>
                  <div className="d-flex align-items-center mt-60">
                    <Link to="/contact" className="butn butn-md butn-bord radius-30">
                      <span className="text">Contact Me</span>
                    </Link>
                    <div className="icon-img-60 ml-20">
                      <img src="/assets/imgs/icon-img/arrow-down-big.png" alt="" width="60" height="60" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="info d-flex align-items-center justify-content-end mt-100">
          <div className="item">
            <h6 className="sub-title mb-10">Email :</h6>
            <span className="p-color">{EMAIL}</span>
          </div>
          <div className="item">
            <h6 className="sub-title mb-10">Based in :</h6>
            <span className="p-color">{LOCATION}</span>
          </div>
          <div className="item">
            <h6 className="sub-title mb-10">Experience :</h6>
            <span className="p-color">{EXPERIENCE}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
