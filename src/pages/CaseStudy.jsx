import { Link, useParams } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import CallMarquee from '../components/CallMarquee.jsx';
import NotFound from './NotFound.jsx';
import { findCaseStudy } from '../data/caseStudies.js';

// Highlights the [notes to fill in] so they are easy to spot while writing.
function Text({ children }) {
  return children.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith('[') ? (
      <mark className="case-todo" key={i}>
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function Study({ study }) {
  // Kept out of search results while it is a draft or still has [notes to fill in].
  const unfinished = JSON.stringify(study).includes('[');
  usePageMeta(`${study.name} case study | Putra Andara`, study.summary, { noindex: study.draft || unfinished });

  return (
    <>
      <PageHeader title={study.name} thin="Case Study" />

      <section className="case-study section-padding pb-0">
        <div className="container">
          {study.draft && (
            <p className="case-draft" role="note">
              Draft. This page is only visible on your own computer until it is moved from <code>DRAFTS</code> to{' '}
              <code>PUBLISHED</code> in src/data/caseStudies.js.
            </p>
          )}

          <div className="row mb-80" data-reveal>
            <div className="col-lg-7">
              <h6 className="sub-title main-color mb-15">{study.kind}</h6>
              <h3 className="mb-30">{study.summary}</h3>
              <a href={study.href} target="_blank" rel="noreferrer" className="butn butn-md butn-bord radius-30">
                <span className="text">Visit the live site</span>
              </a>
            </div>
            <div className="col-lg-4 offset-lg-1">
              <dl className="case-facts">
                {study.facts.map((fact) => (
                  <div className="bord-thin-bottom" key={fact.label}>
                    <dt className="sub-title">{fact.label}</dt>
                    <dd>
                      <Text>{fact.value}</Text>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mb-80" data-reveal>
            <img
              decoding="async"
              src={study.cover}
              alt={`${study.name} home page`}
              className="radius-15 case-cover"
              width="1600"
              height="1000"
            />
          </div>

          {study.sections.map((section) => (
            <div className="row case-section" key={section.title} data-reveal>
              <div className="col-lg-4">
                <h4 className="mb-20">{section.title}</h4>
              </div>
              <div className="col-lg-8">
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i}>
                    <Text>{paragraph}</Text>
                  </p>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-40">
            <Link to="/ui-ux" className="underline">
              <span className="ti-arrow-left mr-10" />
              All UI / UX projects
            </Link>
          </div>
        </div>
      </section>

      <CallMarquee />
    </>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const study = findCaseStudy(slug);
  return study ? <Study study={study} key={study.slug} /> : <NotFound />;
}
