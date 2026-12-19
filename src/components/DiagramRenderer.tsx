import React from 'react';
import { ChartSpec } from '../types/quiz';

interface DiagramRendererProps {
  chart: ChartSpec;
}

const PALETTE = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

export const DiagramRenderer: React.FC<DiagramRendererProps> = ({ chart }) => {
  if (chart.type === 'table' && chart.columns && chart.rows) {
    return (
      <div className="my-3 overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-950/75">
        <div className="border-b border-slate-800 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
          {chart.title}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-900/90 text-slate-300">
              <tr>
                {chart.columns.map((col, idx) => (
                  <th key={idx} className="px-3.5 py-2.5 font-semibold">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-slate-200">
              {chart.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-900/50">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3.5 py-2 ${cIdx === 0 ? 'font-semibold text-white' : 'font-mono'}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (chart.type === 'visual-sequence' && chart.sequenceSteps) {
    return (
      <div className="my-3 rounded-2xl border border-slate-700/70 bg-slate-950/75 p-4">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-rose-300">
          {chart.title}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {chart.sequenceSteps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div
                className={`flex h-14 min-w-[3.5rem] items-center justify-center rounded-xl border px-3 font-mono text-lg font-bold sm:h-16 sm:min-w-[4rem] sm:text-xl ${
                  step === '?'
                    ? 'border-dashed border-amber-400/70 bg-amber-500/10 text-amber-300'
                    : 'border-slate-700 bg-slate-900 text-white shadow-inner'
                }`}
              >
                {step}
              </div>
              {idx < chart.sequenceSteps!.length - 1 && (
                <span className="text-xs font-bold text-slate-500">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  const data = chart.data ?? [];
  if (data.length === 0) return null;

  if (chart.type === 'pie') {
    const total = data.reduce((acc, d) => acc + d.value, 0) || 1;
    let cumulative = 0;
    const cx = 90;
    const cy = 90;
    const r = 72;

    const slices = data.map((d, idx) => {
      const startAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2;
      cumulative += d.value;
      const endAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2;
      const largeArc = d.value / total > 0.5 ? 1 : 0;

      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);

      const midAngle = (startAngle + endAngle) / 2;
      const lx = cx + r * 0.65 * Math.cos(midAngle);
      const ly = cy + r * 0.65 * Math.sin(midAngle);

      const pathData = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
      const color = d.color ?? PALETTE[idx % PALETTE.length];
      return { ...d, pathData, lx, ly, color };
    });

    return (
      <div className="my-3 rounded-2xl border border-slate-700/70 bg-slate-950/75 p-4">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-cyan-300">
          {chart.title}
        </div>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <svg viewBox="0 0 180 180" className="h-44 w-44 shrink-0 drop-shadow-lg">
            {slices.map((s, idx) => (
              <g key={idx}>
                <path
                  d={s.pathData}
                  fill={s.color}
                  stroke="#0f172a"
                  strokeWidth="2"
                  className="transition-opacity hover:opacity-85"
                />
                {s.value / total >= 0.08 && (
                  <text
                    x={s.lx}
                    y={s.ly}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {s.value}
                    {chart.unit ?? ''}
                  </text>
                )}
              </g>
            ))}
            <circle cx={cx} cy={cy} r={24} fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text
              x={cx}
              y={cy}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#e2e8f0"
              fontSize="10"
              fontWeight="700"
            >
              100%
            </text>
          </svg>

          <div className="grid w-full max-w-xs grid-cols-2 gap-2 text-xs">
            {slices.map((s, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5"
              >
                <div className="flex items-center gap-1.5 truncate">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  <span className="truncate text-slate-300">{s.label}</span>
                </div>
                <span className="font-mono font-bold text-white">
                  {s.value}
                  {chart.unit ?? ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (chart.type === 'bar') {
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const chartH = 140;
    const chartW = 320;
    const barW = Math.min(36, Math.floor((chartW - 40) / data.length) - 10);

    return (
      <div className="my-3 rounded-2xl border border-slate-700/70 bg-slate-950/75 p-4">
        <div className="mb-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
          {chart.title}
        </div>
        <svg viewBox={`0 0 ${chartW} ${chartH + 34}`} className="mx-auto w-full max-w-md">
          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = chartH - frac * (chartH - 20);
            return (
              <line
                key={frac}
                x1={24}
                x2={chartW - 10}
                y1={y}
                y2={y}
                stroke="#1e293b"
                strokeDasharray="3 3"
              />
            );
          })}
          {data.map((d, idx) => {
            const h = (d.value / maxVal) * (chartH - 28);
            const step = (chartW - 36) / data.length;
            const x = 28 + idx * step + (step - barW) / 2;
            const y = chartH - h;
            const color = d.color ?? PALETTE[idx % PALETTE.length];
            return (
              <g key={idx}>
                <rect x={x} y={y} width={barW} height={h} rx={5} fill={color} />
                <text
                  x={x + barW / 2}
                  y={y - 5}
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize="10"
                  fontWeight="700"
                >
                  {d.value}
                  {chart.unit ?? ''}
                </text>
                <text
                  x={x + barW / 2}
                  y={chartH + 16}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="10"
                  fontWeight="600"
                >
                  {d.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // Line Chart
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const w = 320;
  const h = 140;
  const padX = 28;
  const padTop = 20;
  const points = data.map((d, idx) => {
    const x = padX + (idx * (w - padX * 2)) / Math.max(1, data.length - 1);
    const y = h - (d.value / maxVal) * (h - padTop - 10);
    return { ...d, x, y };
  });
  const polyPoints = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="my-3 rounded-2xl border border-slate-700/70 bg-slate-950/75 p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
        {chart.title}
      </div>
      <svg viewBox={`0 0 ${w} ${h + 30}`} className="mx-auto w-full max-w-md">
        {[0.25, 0.5, 0.75, 1].map((frac) => {
          const y = h - frac * (h - padTop - 10);
          return (
            <line key={frac} x1={16} x2={w - 16} y1={y} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
          );
        })}
        <polyline fill="none" stroke="#06b6d4" strokeWidth="2.5" points={polyPoints} />
        {points.map((p, idx) => (
          <g key={idx}>
            <circle cx={p.x} cy={p.y} r="4.5" fill="#8b5cf6" stroke="#ffffff" strokeWidth="1.5" />
            <text x={p.x} y={p.y - 9} textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">
              {p.value}
              {chart.unit ?? ''}
            </text>
            <text x={p.x} y={h + 18} textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};
