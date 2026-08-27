"use client";

import { useState } from "react";
import { renderMarkdown } from "@/lib/content/markdown";

type Props = {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
};

export default function MarkdownEditor({ value, onChange, rows = 20 }: Props) {
  const [mode, setMode] = useState<"write" | "preview">("write");

  return (
    <div className="rounded-md border border-line bg-white">
      <div className="flex items-center gap-1 border-b border-line px-2 py-1.5">
        <button
          type="button"
          onClick={() => setMode("write")}
          className={`rounded px-2.5 py-1 text-xs font-medium ${
            mode === "write" ? "bg-surface text-ink" : "text-muted"
          }`}
        >
          Yaz
        </button>
        <button
          type="button"
          onClick={() => setMode("preview")}
          className={`rounded px-2.5 py-1 text-xs font-medium ${
            mode === "preview" ? "bg-surface text-ink" : "text-muted"
          }`}
        >
          Önizle
        </button>
        <span className="ml-auto pr-2 text-xs text-muted">Markdown</span>
      </div>

      {mode === "write" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          spellCheck={false}
          className="w-full resize-y bg-transparent px-4 py-3 font-mono text-sm leading-relaxed text-ink outline-none"
          placeholder={"# Başlık\n\nİçeriği buraya Markdown olarak yaz..."}
        />
      ) : (
        <div
          className="prose prose-neutral max-w-none px-4 py-3"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(value || "*İçerik yok*") }}
        />
      )}
    </div>
  );
}
