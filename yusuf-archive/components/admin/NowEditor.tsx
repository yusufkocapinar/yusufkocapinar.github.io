"use client";

import { useState } from "react";
import type { NowContent } from "@/lib/types";
import { Label, Textarea, FieldGroup } from "@/components/ui/Field";
import Button from "@/components/ui/Button";
import { formatDateTr } from "@/lib/utils/date";

export default function NowEditor({ initial }: { initial: NowContent }) {
  const [suAnda, setSuAnda] = useState(initial.suAnda);
  const [ogreniyorum, setOgreniyorum] = useState(initial.ogreniyorum);
  const [uzerindeCalisiyorum, setUzerindeCalisiyorum] = useState(initial.uzerindeCalisiyorum);
  const [okuyorum, setOkuyorum] = useState(initial.okuyorum);
  const [dusunuyorum, setDusunuyorum] = useState(initial.dusunuyorum);

  const [updatedAt, setUpdatedAt] = useState(initial.updatedAt);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);

    try {
      const res = await fetch("/api/now", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          suAnda,
          ogreniyorum,
          uzerindeCalisiyorum,
          okuyorum,
          dusunuyorum,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Kaydedilemedi.");
        return;
      }
      setUpdatedAt(data.now.updatedAt);
      setSaved(true);
    } catch {
      setError("Bir şeyler ters gitti.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <p className="mb-6 text-xs text-muted">Son güncelleme: {formatDateTr(updatedAt)}</p>

      <FieldGroup>
        <Label htmlFor="suAnda">Şu anda</Label>
        <Textarea id="suAnda" rows={2} value={suAnda} onChange={(e) => setSuAnda(e.target.value)} />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="ogreniyorum">Öğreniyorum</Label>
        <Textarea id="ogreniyorum" rows={2} value={ogreniyorum} onChange={(e) => setOgreniyorum(e.target.value)} />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="uzerindeCalisiyorum">Üzerinde çalışıyorum</Label>
        <Textarea
          id="uzerindeCalisiyorum"
          rows={2}
          value={uzerindeCalisiyorum}
          onChange={(e) => setUzerindeCalisiyorum(e.target.value)}
        />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="okuyorum">Okuyorum</Label>
        <Textarea id="okuyorum" rows={2} value={okuyorum} onChange={(e) => setOkuyorum(e.target.value)} />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="dusunuyorum">Düşünüyorum</Label>
        <Textarea id="dusunuyorum" rows={2} value={dusunuyorum} onChange={(e) => setDusunuyorum(e.target.value)} />
      </FieldGroup>

      {error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}
      {saved && !error && (
        <p className="mb-4 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          Kaydedildi.
        </p>
      )}

      <Button type="submit" disabled={saving}>
        {saving ? "Kaydediliyor..." : "Kaydet"}
      </Button>
    </form>
  );
}
