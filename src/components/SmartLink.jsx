import { Link } from 'react-router-dom';
import { useLightbox } from './Lightbox.jsx';

// One link component for the three kinds of link described in data/site.js.
export default function SmartLink({ link, children, ...rest }) {
  const openLightbox = useLightbox();

  if (link.image) {
    return (
      <a
        href={link.image}
        onClick={(e) => {
          // Ctrl/Cmd-click still opens the file in a new tab.
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          openLightbox({ src: link.image, title: link.imageTitle });
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link to={link.href} {...rest}>
      {children}
    </Link>
  );
}
