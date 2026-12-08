import { MARQUEE_SKILLS } from '../../data/site.js';

function Box() {
  return (
    <div className="box">
      {MARQUEE_SKILLS.map((skill) => (
        <div className="item" key={skill}>
          <h4 className="d-flex align-items-center">
            <span>{skill}</span>
            <span className="icon-img-50 ml-40">
              <img src="/assets/imgs/star.png" alt="" width="50" height="50" />
            </span>
          </h4>
        </div>
      ))}
    </div>
  );
}

export default function SkillsMarquee() {
  return (
    <section className="marq" aria-hidden="true">
      <div className="main-marq lrg sub-bg pt-20 pb-20 shadow-off">
        <div className="slide-har st1">
          <Box />
          <Box />
        </div>
      </div>
    </section>
  );
}
