"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Project, ProjectStatus } from "@/lib/types";
import { Input, Label, Textarea, FieldGroup, Select } from "@/components/ui/Field";
import MarkdownEditor from "@/components/admin/MarkdownEditor";
import Button from "@/components/ui/Button";

type Props = {
  initial?: Project;
};

const STATUS_OPTIONS: { value: ProjectStatus; label: string }[] = [
  { value: "fikir", label: "Fikir aşamasında" },
  { value: "devam-ediyor", label: "Devam ediyor" },
  { value: "duraklatildi", label: "Duraklatıldı" },
  { value: "tamamlandi", label: "Tamamlandı" },
];

export default function ProjectForm({ initial }: Props) {
  const router = useRouter();
  const isEdit = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [year, setYear] = useState(initial?.year ?? new Date().getFullYear());
  const [status, setStatus] = useState<ProjectStatus>(initial?.status ?? "devam-ediyor");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [technologies, setTechnologies] = useState(initial?.technologies.join(", ") ?? "");
  const [collaborators, setCollaborators] = useState(initial?.collaborators.join(", ") ?? "");
  const [linksText, setLinksText] = useState(
    initial?.links.map((l) => `${l.label} | ${l.url}`).join("\n") ?? ""
  );
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [contentStatus, setContentStatus] = useState(initial?.contentStatus ?? "draft");
  const [content, setContent] = useState(initial?.content ?? "");

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function parseLinks() {
    return linksText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, url] = line.split("|").map((s) => s.trim());
        return { label: label || url, url: url || label };
      });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const payload = {
      title,
      slug,
      description,
      year: Number(year),
      status,
      category,
      technologies: technologies.split(",").map((t) => t.trim()).filter(Boolean),
      collaborators: collaborators.split(",").map((t) => t.trim()).filter(Boolean),
      links: parseLinks(),
      coverImage,
      featured,
      contentStatus,
      content,
    };

    try {
      const res = await fetch(
        isEdit ? `/api/projects/${initial!.slug}` : "/api/projects",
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
      router.push("/admin/projeler");
      router.refresh();
    } catch {
      setError("Bir şeyler ters gitti.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!confirm(`"${initial.title}" projesini silmek istediğine emin misin?`)) return;
    await fetch(`/api/projects/${initial.slug}`, { method: "DELETE" });
    router.push("/admin/projeler");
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

      <FieldGroup>
        <Label htmlFor="description">Kısa açıklama</Label>
        <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
      </FieldGroup>

      <div className="grid grid-cols-2 gap-4">
        <FieldGroup>
          <Label htmlFor="year">Yıl</Label>
          <Input id="year" type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} required />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="status">Proje durumu</Label>
          <Select id="status" value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)}>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </FieldGroup>
      </div>

      <FieldGroup>
        <Label htmlFor="category">Kategori</Label>
        <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="ör. Hesaplamalı Biyoloji" />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="technologies">Yöntemler / teknolojiler (virgülle ayır)</Label>
        <Input id="technologies" value={technologies} onChange={(e) => setTechnologies(e.target.value)} placeholder="Python, BLAST, R" />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="collaborators">Birlikte çalışılanlar (virgülle ayır, opsiyonel)</Label>
        <Input id="collaborators" value={collaborators} onChange={(e) => setCollaborators(e.target.value)} />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="links">Bağlantılar (her satıra bir tane: Etiket | URL)</Label>
        <Textarea
          id="links"
          value={linksText}
          onChange={(e) => setLinksText(e.target.value)}
          rows={3}
          placeholder={"GitHub | https://github.com/...\nRapor (PDF) | https://..."}
        />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="coverImage">Kapak görseli (URL, opsiyonel)</Label>
        <Input id="coverImage" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} />
      </FieldGroup>

      <div className="grid grid-cols-2 gap-4">
        <FieldGroup>
          <Label htmlFor="contentStatus">Yayın durumu</Label>
          <Select
            id="contentStatus"
            value={contentStatus}
            onChange={(e) => setContentStatus(e.target.value as "draft" | "published")}
          >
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
        <Label>İçerik (Problem, Yaklaşım, Sonuçlar...)</Label>
        <MarkdownEditor value={content} onChange={setContent} />
      </FieldGroup>

      {error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={saving}>
          {saving ? "Kaydediliyor..." : isEdit ? "Değişiklikleri kaydet" : "Projeyi oluştur"}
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
