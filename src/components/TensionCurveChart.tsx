import { Language } from '../types/simulator';
import { TRANSLATIONS } from '../data/translations';

interface TensionPoint {
  step: number;
  tension: number;
  trust: number;
}

interface TensionCurveChartProps {
  points: TensionPoint[];
  totalSteps: number;
  lang: Language;
}

export function TensionCurveChart({ points, totalSteps, lang }: TensionCurveChartProps) {
  const t = TRANSLATIONS[lang];
  const width = 460;
  const height = 148;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 26;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const getX = (stepIndex: number) => {
    if (totalSteps <= 0) return padLeft;
    return padLeft + (stepIndex / totalSteps) * innerW;
  };

  const getY = (val: number) => {
    const clamped = Math.max(0, Math.min(100, val));
    return padTop + ((100 - clamped) / 100) * innerH;
  };

  const tensionPath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(pt.step).toFixed(1)} ${getY(pt.tension).toFixed(1)}`)
    .join(' ');

  const trustPath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(pt.step).toFixed(1)} ${getY(pt.trust).toFixed(1)}`)
    .join(' ');

  const latest = points[points.length - 1] ?? { tension: 50, trust: 50 };

  const statusText =
    latest.tension >= 65
      ? t.stage.states.agitated
      : latest.tension >= 42
        ? t.stage.states.guarded
        : t.stage.states.cooperative;

  const statusColor =
    latest.tension >= 65
      ? 'text-[#B83B3B]'
      : latest.tension >= 42
        ? 'text-[#A36A16]'
        : 'text-[#1E7E58]';

  const statusSymbol = latest.tension >= 65 ? '▲' : latest.tension >= 42 ? '◆' : '●';

  return (
    <div className="rounded-xl border border-[#DCE4EC] bg-[#FAFBFD] p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs font-medium text-[#4A5C6F]">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="inline-block h-2 w-4 rounded-xs bg-[#B83B3B]" />
            {t.stage.tensionLabel}:{' '}
            <strong className="font-mono tabular-nums text-[#152332]">{latest.tension}%</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="inline-block h-2 w-4 rounded-xs bg-[#1E7E58]" />
            {t.stage.trustLabel}:{' '}
            <strong className="font-mono tabular-nums text-[#152332]">{latest.trust}%</strong>
          </span>
        </div>

        <div className={`text-xs font-semibold ${statusColor}`}>
          <span aria-hidden="true" className="mr-1">
            {statusSymbol}
          </span>
          {statusText}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`${t.stage.tensionLabel} & ${t.stage.trustLabel}`}
      >
        {[0, 50, 100].map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E2E9F0"
                strokeDasharray={tick === 50 ? '3 3' : undefined}
                strokeWidth="1"
              />
              <text
                x={padLeft - 6}
                y={y + 3.5}
                textAnchor="end"
                className="fill-[#708294] font-mono text-[10px]"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {Array.from({ length: totalSteps + 1 }).map((_, idx) => {
          const x = getX(idx);
          return (
            <g key={idx}>
              <line
                x1={x}
                y1={padTop}
                x2={x}
                y2={padTop + innerH}
                stroke="#EEF2F6"
                strokeWidth="1"
              />
              <text
                x={x}
                y={height - 6}
                textAnchor="middle"
                className="fill-[#708294] font-mono text-[10px]"
              >
                {idx === 0 ? 'S0' : `S${idx}`}
              </text>
            </g>
          );
        })}

        {points.length > 1 && (
          <>
            <path
              d={tensionPath}
              fill="none"
              stroke="#B83B3B"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={trustPath}
              fill="none"
              stroke="#1E7E58"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {points.map((pt) => (
          <g key={pt.step}>
            <circle
              cx={getX(pt.step)}
              cy={getY(pt.tension)}
              r="4"
              fill="#FFFFFF"
              stroke="#B83B3B"
              strokeWidth="2"
            />
            <circle
              cx={getX(pt.step)}
              cy={getY(pt.trust)}
              r="4"
              fill="#FFFFFF"
              stroke="#1E7E58"
              strokeWidth="2"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
