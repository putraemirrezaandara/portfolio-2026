import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UIUX_FILTERS, UIUX_PROJECTS } from '../data/site.js';
import { caseStudyFor } from '../data/caseStudies.js';

const matches = (project, key) => key === '*' || project.group === key;

export default function UiUxGrid() {
  const [filter, setFilter] = useState('*');
  const visible = UIUX_PROJECTS.filter((p) => matches(p, filter));

  function choose(key) {
    setFilter(key);
    // The page height changes with the number of cards shown.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  return (
    <section className="work-grid section-padding pb-0">
      <div className="container">
        <div className="row mb-80" data-reveal>
          <div className="col-lg-4">
            <div className="sec-head">
              <h6 className="sub-title main-color mb-10">Live websites</h6>
              <h3>UI / UX Projects</h3>
            </div>
          </div>
          <div className="filtering col-lg-8 d-flex justify-content-end align-items-end">
            <div>
              <div className="filter">
                {UIUX_FILTERS.map((f) => (
                  <span
                    key={f.key}
                    role="button"
                    tabIndex={0}
                    aria-pressed={filter === f.key}
                    className={filter === f.key ? 'active' : ''}
                    data-count={String(UIUX_PROJECTS.filter((p) => matches(p, f.key)).length).padStart(2, '0')}
                    onClick={() => choose(f.key)}
                    onKeyDown={(e) => e.key === 'Enter' && choose(f.key)}
                  >
                    {f.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="gallery row md-marg" data-reveal>
          {visible.map((project) => {
            const study = caseStudyFor(project.name);
            return (
            <div className="col-lg-4 col-md-6 items" key={project.name}>
              <div className="item mb-50">
                <a href={project.href} target="_blank" rel="noreferrer" className="img d-block">
                  <img
                    decoding="async"
                    src={project.img}
                    alt={`${project.name} home page`}
                    className="radius-10"
                    width="1600"
                    height="1000"
                  />
                </a>
                <div className="cont d-flex align-items-end mt-30">
                  <div>
                    <span className="p-color mb-5 sub-title">{project.type}</span>
                    <h6>{project.name}</h6>
                    {study && (
                      <Link to={`/ui-ux/${study.slug}`} className="underline fz-14 mt-10 d-inline-block">
                        Read the case study
                      </Link>
                    )}
                  </div>
                  <div className="ml-auto">
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit the ${project.name} website`}
                    >
                      <span className="ti-arrow-top-right" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
