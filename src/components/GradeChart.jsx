import { useState } from 'react';

export default function GradeChart({ semesters, unit, max }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  if (!semesters || semesters.length < 2) return null;

  const width = 620;
  const height = 168;
  const padX = 52;
  const plotInset = 18;
  const padTop = 26;
  const padBottom = 34;
  const innerW = width - padX * 2 - plotInset * 2;
  const innerH = height - padTop - padBottom;

  const values = semesters.map((s) => s.score);
  const minDomain =
    unit === 'SGPA'
      ? Math.max(0, Math.floor(Math.min(...values) - 0.8))
      : Math.max(0, Math.floor((Math.min(...values) - 10) / 5) * 5);
  const maxDomain =
    unit === 'SGPA'
      ? Math.min(max, Math.ceil(Math.max(...values) + 0.6))
      : Math.min(max, Math.ceil((Math.max(...values) + 8) / 5) * 5);

  const range = Math.max(1, maxDomain - minDomain);

  const points = semesters.map((sem, i) => {
    const x = padX + plotInset + (innerW * i) / (semesters.length - 1);
    const y = padTop + innerH - ((sem.score - minDomain) / range) * innerH;
    return { x, y, sem };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    padTop + innerH
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`;

  const gridTicks = [minDomain, minDomain + range / 2, maxDomain];
  const active = hoverIdx !== null ? points[hoverIdx] : points[points.length - 1];

  return (
    <div className="chart-wrap">
      <div className="chart-header">
        <p className="chart-title">Semester Progression ({unit})</p>
        <span className="chart-readout">
          {active.sem.term} ({active.sem.exam}): <strong>{active.sem.displayScore}</strong>
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="grade-svg"
        role="img"
        aria-label={`Line chart showing semester progression in ${unit}`}
      >
        {gridTicks.map((tick) => {
          const y = padTop + innerH - ((tick - minDomain) / range) * innerH;
          return (
            <g key={tick}>
              <line
                x1={padX}
                x2={width - padX}
                y1={y}
                y2={y}
                stroke="var(--border)"
                strokeDasharray="3 4"
              />
              <text
                x={padX - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="var(--text-secondary)"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {unit === 'SGPA' ? tick.toFixed(1) : `${Math.round(tick)}%`}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="rgba(37, 99, 235, 0.1)" />
        <path
          d={linePath}
          fill="none"
          stroke="var(--blue)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {points.map((p, idx) => {
          const isActive = hoverIdx === idx;
          return (
            <g
              key={p.sem.term}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
              onFocus={() => setHoverIdx(idx)}
              onBlur={() => setHoverIdx(null)}
              tabIndex={0}
              aria-label={`${p.sem.term}: ${p.sem.displayScore}`}
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={isActive ? 7 : 5}
                fill="var(--card-bg)"
                stroke="var(--blue)"
                strokeWidth={isActive ? 3 : 2.2}
              />
              <text
                x={p.x}
                y={p.y - 13}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill={isActive ? 'var(--blue)' : 'var(--text-main)'}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {p.sem.displayScore}
              </text>
              <text
                x={p.x}
                y={height - 10}
                textAnchor="middle"
                fontSize="11"
                fill="var(--text-secondary)"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {p.sem.term}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
