// The site's signature rating element: a ring that visually "opens"
// based on the score, tying the "Lens" brand to real rating data
// instead of a generic star icon.
export default function ApertureScore({ score, size = "md" }) {
  const pct = Math.max(0, Math.min(10, score)) / 10;
  const degrees = Math.round(pct * 360);

  const sizeClass = size === "sm" ? "sm" : size === "lg" ? "lg" : "";

  return (
    <div className={`aperture ${sizeClass}`}>
      <div
        className="ring"
        style={{
          background: `conic-gradient(var(--amber) 0deg ${degrees}deg, var(--line) ${degrees}deg 360deg)`
        }}
      />
      <div className="core">{score.toFixed(1)}</div>
    </div>
  );
}
