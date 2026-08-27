import { getNow } from "@/lib/content/now";
import NowEditor from "@/components/admin/NowEditor";

export default async function AdminNowPage() {
  const now = await getNow();

  return (
    <div>
      <h1 className="mb-6 font-heading text-2xl text-ink">Now</h1>
      <NowEditor initial={now} />
    </div>
  );
}
