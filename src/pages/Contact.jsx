import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import ContactSection from '../components/ContactSection.jsx';

export default function Contact() {
  usePageMeta('Contact — Putra Andara', 'Get in touch with Putra Andara for UI/UX, graphic and 3D design work.');

  return (
    <>
      <PageHeader title="Get In" thin="Touch" />
      <ContactSection />
    </>
  );
}
