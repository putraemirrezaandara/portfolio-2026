import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';

export default function NotFound() {
  usePageMeta('Page not found | Putra Andara', 'This page does not exist.', { noindex: true });

  return (
    <>
      <PageHeader title="Page" thin="Not Found" />
      <section className="section-padding">
        <div className="container text-center">
          <p className="fz-18 mb-40">There is nothing at this address. It may have moved, or the link may be mistyped.</p>
          <Link to="/" className="butn butn-md butn-bord radius-30">
            <span className="text">Back to home</span>
          </Link>
        </div>
      </section>
    </>
  );
}
