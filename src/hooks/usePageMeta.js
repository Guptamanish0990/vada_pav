// src/hooks/usePageMeta.js
import { useEffect } from "react";

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function usePageMeta({ title, description, og = {} }) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) upsertMeta("name", "description", description);

    // Open Graph (social)
    if (og.title || title) upsertMeta("property", "og:title", og.title || title);
    if (og.type) upsertMeta("property", "og:type", og.type);
    if (og.siteName) upsertMeta("property", "og:site_name", og.siteName);
    if (og.image) upsertMeta("property", "og:image", og.image);
  }, [title, description, og.title, og.type, og.siteName, og.image]);
}
