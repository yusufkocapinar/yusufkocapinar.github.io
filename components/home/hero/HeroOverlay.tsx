export default function HeroOverlay() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-10"
      style={{
        background: `
          linear-gradient(
            90deg,
            rgba(8,8,8,.72) 0%,
            rgba(8,8,8,.52) 22%,
            rgba(8,8,8,.18) 46%,
            rgba(8,8,8,.04) 68%,
            rgba(8,8,8,0) 100%
          )
        `,
      }}
    />
  );
}