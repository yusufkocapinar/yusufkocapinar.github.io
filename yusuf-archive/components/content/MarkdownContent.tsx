import { renderMarkdown } from "@/lib/content/markdown";

export default function MarkdownContent({ markdown }: { markdown: string }) {
  const html = renderMarkdown(markdown || "");
  return (
    <div
      className="prose prose-neutral max-w-prose"
      // Rendered Markdown is sanitized in lib/content/markdown.ts before
      // reaching this point (content is authored via the protected admin
      // panel, but sanitization is a defense-in-depth measure regardless).
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
