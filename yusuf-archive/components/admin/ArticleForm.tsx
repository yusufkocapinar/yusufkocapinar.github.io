"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Article } from "@/lib/types";
import { Input, Label, Textarea, FieldGroup, Select } from "@/components/ui/Field";
import MarkdownEditor from "@/components/admin/MarkdownEditor";
import Button from "@/components/ui/Button";
import { todayIso } from "@/lib/utils/date";

type Props = {
  initial?: Article;
};

export default function ArticleForm({ initial }: Props) {
  const router = useRouter();
  const isEdit = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [date, setDate] = useState(initial?.date ?? todayIso());
  const [category, setCategory] = useState(initial?.category ?? "");
  const [tags, setTags] = useState(initial?.tags.join(", ") ?? "");
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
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
      excerpt,
      date,
      category,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      coverImage,
      featured,
      status,
      content,
    };

    try {
      const res = await fetch(
        isEdit ? `/api/articles/${initial!.slug}` : "/api/articles",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Kaydedilemedi.");
        return;
      }
      router.push("/admin/yazilar");
      router.refresh();
    } catch {
      setError("Bir şeyler ters gitti.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!confirm(`"${initial.title}" yazısını silmek istediğine emin misin?`)) return;
    await fetch(`/api/articles/${initial.slug}`, { method: "DELETE" });
    router.push("/admin/yazilar");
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
        <Input id="slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="orn-yazi-basligi" />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="excerpt">Kısa açıklama</Label>
        <Textarea id="excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} />
      </FieldGroup>

      <div className="grid grid-cols-2 gap-4">
        <FieldGroup>
          <Label htmlFor="date">Tarih</Label>
          <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="category">Kategori</Label>
          <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="ör. Biyoinformatik" />
        </FieldGroup>
      </div>

      <FieldGroup>
        <Label htmlFor="tags">Etiketler (virgülle ayır)</Label>
        <Input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="biyoloji, veri, araştırma" />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="coverImage">Kapak görseli (URL, opsiyonel)</Label>
        <Input id="coverImage" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} placeholder="/images/..." />
      </FieldGroup>

      <div className="grid grid-cols-2 gap-4">
        <FieldGroup>
          <Label htmlFor="status">Durum</Label>
          <Select id="status" value={status} onChange={(e) => setStatus(e.target.value as "draft" | "published")}>
            <option value="draft">Taslak</option>
            <option value="published">Yayında</option>
          </Select>
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="featured">Öne çıkar</Label>
          <label className="flex h-[38px] items-center gap-2 text-sm text-ink">
            <input
              id="featured"
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            Ana sayfada göster
          </label>
        </FieldGroup>
      </div>

      <FieldGroup>
        <Label>İçerik</Label>
        <MarkdownEditor value={content} onChange={setContent} />
      </FieldGroup>

      {error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={saving}>
          {saving ? "Kaydediliyor..." : isEdit ? "Değişiklikleri kaydet" : "Yazıyı oluştur"}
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
