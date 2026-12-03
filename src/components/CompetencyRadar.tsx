import { CompetencyScores, Language } from '../types/simulator';
import { COMPETENCY_KEYS, TRANSLATIONS } from '../data/translations';

interface CompetencyRadarProps {
  scores: CompetencyScores;
  lang: Language;
  baseline?: CompetencyScores;
}

export function CompetencyRadar({ scores, lang, baseline }: CompetencyRadarProps) {
  const t = TRANSLATIONS[lang];
  const size = 300;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 96;
  const levels = [25, 50, 75, 100];
  const totalAxes = COMPETENCY_KEYS.length;

  const getCoords = (axisIdx: number, pct: number) => {
    const angle = (Math.PI * 2 * axisIdx) / totalAxes - Math.PI / 2;
    const r = (Math.max(0, Math.min(100, pct)) / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const buildPolygonPoints = (data: CompetencyScores) =>
    COMPETENCY_KEYS.map((key, idx) => {
      const { x, y } = getCoords(idx, data[key]);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto w-full max-w-[300px] h-auto overflow-visible"
      role="img"
      aria-label={t.results.radarTitle}
    >
      {levels.map((lvl) => {
        const ringPoints = COMPETENCY_KEYS.map((_, idx) => {
          const { x, y } = getCoords(idx, lvl);
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        }).join(' ');
        return (
          <polygon
            key={lvl}
            points={ringPoints}
            fill="none"
            stroke="#DCE4EC"
            strokeWidth="1"
          />
        );
      })}

      {COMPETENCY_KEYS.map((key, idx) => {
        const end = getCoords(idx, 100);
        const labelPos = getCoords(idx, 124);
        const val = scores[key];
        return (
          <g key={key}>
            <line
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke="#DCE4EC"
              strokeWidth="1"
            />
            <text
              x={labelPos.x}
              y={labelPos.y - 3}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-[#25364A] text-[11px] font-semibold"
            >
              {t.competencies[key].short}
            </text>
            <text
              x={labelPos.x}
              y={labelPos.y + 10}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-[#164E7A] font-mono text-[10px] font-semibold"
            >
              {val}%
            </text>
          </g>
        );
      })}

      {baseline && (
        <polygon
          points={buildPolygonPoints(baseline)}
          fill="#B88B32"
          fillOpacity="0.12"
          stroke="#B88B32"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
      )}

      <polygon
        points={buildPolygonPoints(scores)}
        fill="#164E7A"
        fillOpacity="0.18"
        stroke="#164E7A"
        strokeWidth="2.2"
      />

      {COMPETENCY_KEYS.map((key, idx) => {
        const { x, y } = getCoords(idx, scores[key]);
        return (
          <circle
            key={key}
            cx={x}
            cy={y}
            r="4"
            fill="#FFFFFF"
            stroke="#164E7A"
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
}
