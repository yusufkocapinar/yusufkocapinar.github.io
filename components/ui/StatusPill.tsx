import type { ProjectStatus } from "@/lib/types";

const LABELS: Record<ProjectStatus, string> = {
  fikir: "Fikir aşamasında",
  "devam-ediyor": "Devam ediyor",
  duraklatildi: "Duraklatıldı",
  tamamlandi: "Tamamlandı",
};

export default function StatusPill({ status }: { status: ProjectStatus }) {
  return <span>{LABELS[status] ?? status}</span>;
}
