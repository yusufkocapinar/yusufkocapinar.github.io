export default function HeroOverlay() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-10"
      style={{
        background: `
          linear-gradient(
            90deg,
            rgba(6,6,6,.78) 0%,
            rgba(6,6,6,.56) 24%,
            rgba(6,6,6,.28) 48%,
            rgba(6,6,6,.08) 70%,
            rgba(6,6,6,0) 100%
          )
        `,
      }}
    />
  );
}