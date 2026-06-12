import { useEffect } from 'react';

// Lightweight SEO helper — sets title + meta description per route.
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title, description]);
}
