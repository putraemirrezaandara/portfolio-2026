import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import ContactSection from '../components/ContactSection.jsx';

export default function Contact() {
  usePageMeta('Contact | Putra Andara', 'Get in touch with Putra Andara about UX, 3D or graphic design work.');

  return (
    <>
      <PageHeader title="Get In" thin="Touch" />
      <ContactSection />
    </>
  );
}
