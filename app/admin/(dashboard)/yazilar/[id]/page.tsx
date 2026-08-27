import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/content/articles";
import ArticleForm from "@/components/admin/ArticleForm";

export default async function EditArticlePage({ params }: { params: { id: string } }) {
  const article = await getArticleBySlug(params.id);
  if (!article) notFound();

  return (
    <div>
      <h1 className="mb-6 font-heading text-2xl text-ink">Yazıyı düzenle</h1>
      <ArticleForm initial={article} />
    </div>
  );
}
