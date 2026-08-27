import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center">
      <p className="mb-4 text-xs uppercase tracking-[0.14em] text-muted">404</p>
      <h1 className="mb-4 font-heading text-3xl text-ink">Bu sayfa arşivde yok.</h1>
      <Link href="/" className="text-sm text-ink underline underline-offset-4">
        Ana sayfaya dön
      </Link>
    </div>
  );
}
