import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import UiUxGrid from '../components/UiUxGrid.jsx';
import CallMarquee from '../components/CallMarquee.jsx';

export default function UiUx() {
  usePageMeta(
    'UI / UX Design | Putra Andara',
    'UI/UX work by Putra Andara on three live e-commerce websites: Sohnne, Enigwatch and Sofatica.'
  );

  return (
    <>
      <PageHeader title="UI / UX" thin="Design" />
      <UiUxGrid />
      <CallMarquee />
    </>
  );
}
