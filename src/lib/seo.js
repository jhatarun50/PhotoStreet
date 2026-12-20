import { useEffect } from "react";

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/** Sets title, meta description, Open Graph basics and canonical for a page. */
export function usePageSeo({ title, description, canonical, image }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:type"]', "content", "website");
    if (canonical) setMeta('meta[property="og:url"]', "content", canonical);
    if (image) setMeta('meta[property="og:image"]', "content", image);

    let canonicalEl = null;
    if (canonical) {
      canonicalEl = document.createElement("link");
      canonicalEl.rel = "canonical";
      canonicalEl.href = canonical;
      canonicalEl.dataset.pageCanonical = "";
      document.head.appendChild(canonicalEl);
    }

    return () => {
      document.title = previousTitle || title;
      canonicalEl?.remove();
    };
  }, [title, description, canonical, image]);
}
