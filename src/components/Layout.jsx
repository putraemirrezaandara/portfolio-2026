import { Outlet, useLocation } from 'react-router-dom';
import Loader from './Loader.jsx';
import Cursor from './Cursor.jsx';
import ProgressScroll from './ProgressScroll.jsx';
import Lines from './Lines.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import SmoothScroll from './SmoothScroll.jsx';
import { LightboxProvider } from './Lightbox.jsx';

// The frame shared by every page. The loader, cursor and menu are mounted once,
// so moving between pages swaps only the content and never replays the loader.
export default function Layout() {
  const { pathname } = useLocation();

  return (
    <LightboxProvider>
      <Loader />
      <Cursor />
      <ProgressScroll />
      <Lines />
      <Navbar />
      {/* key: a fresh smooth-scroll area per page, starting at the top */}
      <SmoothScroll key={pathname}>
        <main className="main-bg o-hidden">
          <Outlet />
        </main>
        <Footer />
      </SmoothScroll>
    </LightboxProvider>
  );
}
