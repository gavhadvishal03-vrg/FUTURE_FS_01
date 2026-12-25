const ITEMS = [
  'JAVA',
  'PYTHON',
  'WEB DEVELOPMENT',
  'REACT & VITE',
  'PHP & MYSQL',
  'GENERATIVE AI',
  'CYBERSECURITY',
  'IOT SYSTEMS',
  'BLOCKCHAIN',
  'DEVOPS LABS',
];

export default function Marquee() {
  return (
    <div className="marquee-band no-print" aria-label="Core skills and focus areas">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
            {ITEMS.map((item) => (
              <span key={`${dup}-${item}`} className="marquee-item">
                <span>{item}</span>
                <span className="marquee-star" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
