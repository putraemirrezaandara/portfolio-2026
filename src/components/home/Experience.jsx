import { EDUCATION, JOBS } from '../../data/site.js';

function Row({ item }) {
  return (
    <div className="item-line row">
      <div className="col-lg-5 col-md-12 exp-role">
        <div className="fz-18 fw-600 mb-5">{item.role}</div>
        <span className="fz-14 opacity-7">{item.note}</span>
      </div>
      <div className="col-lg-4 col-md-7 valign">
        <span>{item.company}</span>
      </div>
      <div className="col-lg-3 col-md-5 valign project-date">
        <span>{item.period}</span>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="awards section-padding">
      <div className="container">
        <div className="sec-head mb-80" data-reveal>
          <span className="sub-title main-color mb-5">Career</span>
          <h3 className="fw-600 fz-50 text-u">
            Work <span className="fw-200">Experience.</span>
          </h3>
        </div>

        <div data-reveal>
          {/* Column labels: hidden on phones, where the columns stack and the labels stop lining up */}
          <div className="item-title row exp-columns">
            <div className="col-lg-5 col-md-12">
              <h6 className="sub-title">Role</h6>
            </div>
            <div className="col-lg-4 col-md-7">
              <h6 className="sub-title">Company</h6>
            </div>
            <div className="col-lg-3 col-md-5 project-date">
              <h6 className="sub-title">Period</h6>
            </div>
          </div>
          {JOBS.map((job) => (
            <Row item={job} key={job.company} />
          ))}
        </div>

        <div className="mt-80" data-reveal>
          <div className="item-title row">
            <div className="col-12">
              <h6 className="sub-title">Education</h6>
            </div>
          </div>
          <Row item={EDUCATION} />
        </div>
      </div>
    </section>
  );
}
