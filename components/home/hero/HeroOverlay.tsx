export default function HeroOverlay() {
  return (
    <div
      className="absolute inset-0 z-10"
      style={{
        background:
          "linear-gradient(to bottom, rgba(0,0,0,.58), rgba(0,0,0,.68))",
      }}
    />
  );
}