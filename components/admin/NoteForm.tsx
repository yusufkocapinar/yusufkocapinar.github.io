"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Note } from "@/lib/types";
import { Input, Label, FieldGroup, Select } from "@/components/ui/Field";
import MarkdownEditor from "@/components/admin/MarkdownEditor";
import Button from "@/components/ui/Button";
import { todayIso } from "@/lib/utils/date";

type Props = {
  initial?: Note;
};

export default function NoteForm({ initial }: Props) {
  const router = useRouter();
  const isEdit = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [date, setDate] = useState(initial?.date ?? todayIso());
  const [topic, setTopic] = useState(initial?.topic ?? "");
  const [tags, setTags] = useState(initial?.tags.join(", ") ?? "");
  const [status, setStatus] = useState(initial?.status ?? "draft");
  const [content, setContent] = useState(initial?.content ?? "");

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const payload = {
      title,
      slug,
      date,
      topic,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      status,
      content,
    };

    try {
      const res = await fetch(isEdit ? `/api/notes/${initial!.slug}` : "/api/notes", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Kaydedilemedi.");
        return;
      }
      router.push("/admin/notlar");
      router.refresh();
    } catch {
      setError("Bir şeyler ters gitti.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!confirm(`"${initial.title}" notunu silmek istediğine emin misin?`)) return;
    await fetch(`/api/notes/${initial.slug}`, { method: "DELETE" });
    router.push("/admin/notlar");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <FieldGroup>
        <Label htmlFor="title">Başlık</Label>
        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="slug">Slug (boş bırakılırsa başlıktan üretilir)</Label>
        <Input id="slug" value={slug} onChange={(e) => setSlug(e.target.value)} />
      </FieldGroup>

      <div className="grid grid-cols-2 gap-4">
        <FieldGroup>
          <Label htmlFor="date">Tarih</Label>
          <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="topic">Konu</Label>
          <Input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="ör. Sistem biyolojisi" />
        </FieldGroup>
      </div>

      <FieldGroup>
        <Label htmlFor="tags">Etiketler (virgülle ayır)</Label>
        <Input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="status">Durum</Label>
        <Select id="status" value={status} onChange={(e) => setStatus(e.target.value as "draft" | "published")}>
          <option value="draft">Taslak</option>
          <option value="published">Yayında</option>
        </Select>
      </FieldGroup>

      <FieldGroup>
        <Label>İçerik</Label>
        <MarkdownEditor value={content} onChange={setContent} rows={12} />
      </FieldGroup>

      {error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={saving}>
          {saving ? "Kaydediliyor..." : isEdit ? "Değişiklikleri kaydet" : "Notu oluştur"}
        </Button>
        {isEdit && (
          <Button type="button" variant="danger" onClick={handleDelete}>
            Sil
          </Button>
        )}
      </div>
    </form>
  );
}
