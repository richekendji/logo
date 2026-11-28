const disciplines = [
  "Logo design",
  "Brand identity",
  "Visual systems",
  "Brand guidelines",
  "Social kits",
];

export function Marquee() {
  const items = [...disciplines, ...disciplines];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
            <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
