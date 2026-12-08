import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_URL } from '../data/site.js';

function setAttr(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// Sets the browser-tab title, description and address tags for the current page.
// noindex keeps a page (the Not Found page) out of search results.
export default function usePageMeta(title, description, { noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = SITE_URL + pathname;
    document.title = title;
    setAttr('meta[property="og:title"]', 'content', title);
    setAttr('meta[property="og:url"]', 'content', url);
    setAttr('link[rel="canonical"]', 'href', url);
    if (description) {
      setAttr('meta[name="description"]', 'content', description);
      setAttr('meta[property="og:description"]', 'content', description);
    }

    let robots = document.querySelector('meta[name="robots"]');
    if (noindex && !robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      document.head.appendChild(robots);
    } else if (!noindex && robots) {
      robots.remove();
    }
  }, [title, description, pathname, noindex]);
}
