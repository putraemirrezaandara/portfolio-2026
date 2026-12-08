import { Link } from 'react-router-dom';

const repeat = (text) => Array(6).fill(text);

function StarItem({ text }) {
  return (
    <div className="item">
      <h4 className="d-flex align-items-center">
        <span>{text}</span>
        <span className="icon-img-50 ml-40">
          <img src="/assets/imgs/star.png" alt="" width="50" height="50" />
        </span>
      </h4>
    </div>
  );
}

function PlainItem({ text }) {
  return (
    <div className="item">
      <h4 className="d-flex align-items-center">
        <span>{text}</span>
      </h4>
    </div>
  );
}

// The two moving "Get In Touch / Contact Us" bands above the footer.
export default function CallMarquee() {
  return (
    <section className="call-marq section-padding o-hidden">
      <div className="main-marq lrg sub-bg pt-20 pb-20">
        <div className="slide-har st1">
          <div className="box" aria-hidden="true">
            {[...repeat('Get In Touch'), ...repeat('Get In Touch')].map((t, i) => (
              <StarItem key={i} text={t} />
            ))}
          </div>
          <Link to="/contact" className="overlay-link" aria-label="Get in touch" />
        </div>
      </div>
      <div className="main-marq bord-item">
        <div className="slide-har st2">
          <div className="box" aria-hidden="true">
            {repeat('Contact Us').map((t, i) => (
              <PlainItem key={i} text={t} />
            ))}
          </div>
          <div className="box" aria-hidden="true">
            {repeat('Contact Us').map((t, i) => (
              <PlainItem key={i} text={t} />
            ))}
          </div>
          <Link to="/contact" className="overlay-link" aria-label="Contact" tabIndex={-1} />
        </div>
      </div>
    </section>
  );
}
