import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/content/projects";
import ProjectForm from "@/components/admin/ProjectForm";

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  const project = await getProjectBySlug(params.id);
  if (!project) notFound();

  return (
    <div>
      <h1 className="mb-6 font-heading text-2xl text-ink">Projeyi düzenle</h1>
      <ProjectForm initial={project} />
    </div>
  );
}
