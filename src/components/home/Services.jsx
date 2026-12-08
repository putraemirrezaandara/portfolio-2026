import { SERVICES, TOOLS } from '../../data/site.js';
import SmartLink from '../SmartLink.jsx';

export default function Services() {
  return (
    <section id="services" className="services-clas">
      <div className="container section-padding bord-bottom-grd pt-0">
        <div className="sec-head mb-80" data-reveal>
          <span className="sub-title main-color mb-5">What I Do</span>
          <h3 className="fw-600 fz-50 text-u">
            Skills <span className="fw-200">&amp; Services.</span>
          </h3>
        </div>

        <div className="row" data-reveal>
          {SERVICES.map((service, i) => (
            <div className="col-lg-4" key={service.title}>
              <div className={`item sub-bg ${i < SERVICES.length - 1 ? 'md-mb30' : ''}`}>
                <div className="icon-img-60 opacity-5 mb-40">
                  <img src={service.icon} alt="" width="60" height="60" loading="lazy" />
                </div>
                <h5>{service.title}</h5>
                <div className="text mt-40">
                  <div className="mb-10">
                    {service.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p>{service.text}</p>
                </div>
                <SmartLink link={service.link} className="mt-40" aria-label={`See ${service.title} work`}>
                  <span className="ti-arrow-top-right" />
                </SmartLink>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-80" data-reveal>
          <h6 className="sub-title mb-30">Tools</h6>
          <div>
            {TOOLS.map((tool) => (
              <span className="tool-pill" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
