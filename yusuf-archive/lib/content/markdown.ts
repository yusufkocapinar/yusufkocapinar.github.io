import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

marked.setOptions({
  gfm: true,
  breaks: false,
});

const ALLOWED_TAGS = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  "p", "br", "hr",
  "strong", "em", "del", "code", "pre",
  "ul", "ol", "li",
  "blockquote",
  "a", "img",
  "table", "thead", "tbody", "tr", "th", "td",
];

/**
 * Renders Markdown into HTML and sanitizes the result before it is ever
 * sent to a browser via dangerouslySetInnerHTML.
 *
 * Content is authored by the site owner through the protected admin
 * panel, but it is now stored in Redis rather than read directly from
 * the filesystem — so this sanitization pass is a defense-in-depth
 * measure against stored XSS (e.g. a compromised admin session, a bug
 * in the editor, or a future contributor with write access), not a
 * statement of distrust in the current single-admin workflow.
 */
export function renderMarkdown(markdown: string): string {
  const html = marked.parse(markdown || "", { async: false }) as string;

  return sanitizeHtml(html, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height"],
      code: ["class"],
      "*": [],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesByTag: {
      img: ["http", "https"],
    },
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        rel: "noopener noreferrer",
      }),
    },
  });
}
