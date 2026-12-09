import { ROLE, STATS } from '../../data/site.js';

export default function About() {
  return (
    <section id="about" className="about-author section-padding">
      <div className="container with-pad">
        <div className="row lg-marg">
          <div className="col-lg-5 valign" data-reveal>
            <div className="profile-img">
              <div className="img">
                <img src="/assets/imgs/header/p2.jpg" alt="Putra Andara" width="1000" height="1400" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>

          <div className="col-lg-7 valign">
            <div className="cont" data-reveal>
              <h6 className="sub-title main-color mb-30">About Me</h6>
              <div className="text">
                <h4 className="mb-30">
                  I&rsquo;m a <span className="fw-200">{ROLE}</span> based in West Jakarta, Indonesia. My work is
                  split between UX design and 3D visualisation.
                </h4>
                <p>
                  I currently work at PT. Equinox Technology Indonesia, where I design web and mobile products and
                  build the 3D models used on the website and in promotions. I like working out how something should
                  work for the person using it, then making it look good. I work closely with product managers and
                  developers, and I try to hand off files that are easy to build from.
                </p>

                <div className="numbers mt-50">
                  <div className="row lg-marg">
                    {STATS.map((stat) => (
                      <div className="col-md-6" key={stat.label}>
                        <div className="item bord-thin-top pt-30 d-flex align-items-end mt-20">
                          <div>
                            <h3 className="fw-300 mb-10">{stat.value}</h3>
                            <h6 className="p-color sub-title">{stat.label}</h6>
                          </div>
                          <div className="ml-auto">
                            <div className="icon-img-40">
                              <img src="/assets/imgs/arw0.png" alt="" width="40" height="40" loading="lazy" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
