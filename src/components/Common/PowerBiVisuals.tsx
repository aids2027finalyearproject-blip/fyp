import React, { useState } from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Target, Info } from 'lucide-react';

// ============================================================================
// 1. POWER BI KPI MULTI-ROW CARD
// ============================================================================
export interface PowerBiKpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  change?: string;
  isPositive?: boolean;
  target?: string;
  accentColor?: 'blue' | 'emerald' | 'amber' | 'purple' | 'rose' | 'indigo';
  icon?: LucideIcon;
  sparklineData?: number[];
  compact?: boolean;
}

export const PowerBiKpiCard: React.FC<PowerBiKpiCardProps> = ({
  title,
  value,
  unit,
  subtitle,
  change,
  isPositive = true,
  target,
  accentColor = 'blue',
  icon: Icon,
  sparklineData = [65, 72, 70, 78, 85, 92],
  compact = true,
}) => {
  const accentClasses = {
    blue: { border: 'border-l-blue-600', iconBg: 'bg-blue-50 text-blue-600', badge: 'bg-blue-50 text-blue-800' },
    emerald: { border: 'border-l-emerald-600', iconBg: 'bg-emerald-50 text-emerald-600', badge: 'bg-emerald-50 text-emerald-800' },
    amber: { border: 'border-l-amber-500', iconBg: 'bg-amber-50 text-amber-600', badge: 'bg-amber-50 text-amber-800' },
    purple: { border: 'border-l-purple-600', iconBg: 'bg-purple-50 text-purple-600', badge: 'bg-purple-50 text-purple-800' },
    rose: { border: 'border-l-rose-600', iconBg: 'bg-rose-50 text-rose-600', badge: 'bg-rose-50 text-rose-800' },
    indigo: { border: 'border-l-indigo-600', iconBg: 'bg-indigo-50 text-indigo-600', badge: 'bg-indigo-50 text-indigo-800' },
  }[accentColor];

  // Generate mini SVG sparkline
  const minVal = Math.min(...sparklineData);
  const maxVal = Math.max(...sparklineData);
  const range = maxVal - minVal || 1;
  const points = sparklineData
    .map((d, i) => {
      const x = (i / (sparklineData.length - 1)) * 48;
      const y = 18 - ((d - minVal) / range) * 14 - 2;
      return `${x},${y}`;
    })
    .join(' ');

  if (compact) {
    return (
      <div className={`bg-white rounded-lg border border-slate-200 border-l-4 ${accentClasses.border} px-3 py-2 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between group min-h-[58px]`}>
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 truncate">
            {title}
          </span>
          {Icon && (
            <div className={`p-1 rounded ${accentClasses.iconBg}`}>
              <Icon className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
        <div className="flex items-baseline justify-between mt-0.5">
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-black text-slate-900 leading-none">{value}</span>
            {unit && <span className="text-[10px] font-bold text-slate-500">{unit}</span>}
          </div>
          {change && (
            <div className={`flex items-center gap-0.5 text-[10px] font-extrabold ${isPositive ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{change}</span>
            </div>
          )}
          {target && <span className="text-[10px] text-slate-400 font-medium truncate">{target}</span>}
          {subtitle && !target && !change && (
            <span className="text-[10px] text-slate-400 truncate max-w-[100px]">{subtitle}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl border border-slate-200 border-l-4 ${accentClasses.border} p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
            {title}
          </span>
          <div className="text-2xl font-black text-slate-900 mt-1 flex items-baseline gap-1">
            <span>{value}</span>
            {unit && <span className="text-xs font-semibold text-slate-500">{unit}</span>}
          </div>
        </div>
        {Icon && (
          <div className={`p-2 rounded-lg ${accentClasses.iconBg} group-hover:scale-110 transition-transform`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
        <div className="space-y-0.5">
          {change && (
            <div className={`flex items-center gap-1 font-bold ${isPositive ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{change}</span>
            </div>
          )}
          {target && <span className="text-slate-500 block font-medium">{target}</span>}
          {subtitle && !target && <span className="text-slate-500 block truncate max-w-[140px]">{subtitle}</span>}
        </div>

        {/* Mini SVG Sparkline */}
        <div className="w-16 h-6 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
          <svg viewBox="0 0 64 24" className="w-full h-full overflow-visible">
            <polyline
              fill="none"
              stroke={accentColor === 'emerald' ? '#059669' : accentColor === 'amber' ? '#d97706' : accentColor === 'purple' ? '#9333ea' : '#2563eb'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. POWER BI DONUT CHART (Interactive SVG)
// ============================================================================
export interface ChartDataItem {
  label: string;
  value: number;
  color: string;
  sublabel?: string;
}

export interface PowerBiDonutChartProps {
  data: ChartDataItem[];
  title?: string;
  subtitle?: string;
  centerText?: string;
  centerSubtext?: string;
  size?: number;
}

export const PowerBiDonutChart: React.FC<PowerBiDonutChartProps> = ({
  data,
  title,
  subtitle,
  centerText,
  centerSubtext,
  size = 200,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;

  const radius = size / 2;
  const outerR = radius - 12;
  const innerR = radius - 38;
  const cx = radius;
  const cy = radius;

  let cumulativeAngle = -Math.PI / 2; // start at top 12 o'clock

  const slices = data.map((item, idx) => {
    const fraction = item.value / total;
    const angle = fraction * 2 * Math.PI;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle = endAngle;

    const isHovered = hoveredIdx === idx;
    const rOuter = isHovered ? outerR + 5 : outerR;

    const x1 = cx + rOuter * Math.cos(startAngle);
    const y1 = cy + rOuter * Math.sin(startAngle);
    const x2 = cx + rOuter * Math.cos(endAngle);
    const y2 = cy + rOuter * Math.sin(endAngle);

    const x3 = cx + innerR * Math.cos(endAngle);
    const y3 = cy + innerR * Math.sin(endAngle);
    const x4 = cx + innerR * Math.cos(startAngle);
    const y4 = cy + innerR * Math.sin(startAngle);

    const largeArc = angle > Math.PI ? 1 : 0;
    const pathData = `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 ${largeArc} 0 ${x4} ${y4} Z`;

    const percentage = Math.round(fraction * 100);

    return {
      ...item,
      pathData,
      percentage,
      isHovered,
    };
  });

  const activeItem = hoveredIdx !== null ? data[hoveredIdx] : null;
  const displayCenter = activeItem
    ? `${activeItem.value}`
    : centerText || `${total}`;
  const displaySub = activeItem
    ? activeItem.label
    : centerSubtext || 'Total';

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3 flex flex-col justify-between">
      {title && (
        <div className="border-b border-slate-100 pb-2.5">
          <h4 className="text-xs sm:text-sm font-bold text-slate-900">{title}</h4>
          {subtitle && <p className="text-[11px] text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-1">
        {/* SVG Donut */}
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="overflow-visible cursor-pointer">
            <g>
              {slices.map((slice, i) => (
                <path
                  key={i}
                  d={slice.pathData}
                  fill={slice.color}
                  stroke="#ffffff"
                  strokeWidth="2"
                  className="transition-all duration-200"
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  opacity={hoveredIdx === null || hoveredIdx === i ? 1 : 0.6}
                />
              ))}
            </g>
          </svg>

          {/* Center Callout */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
            <span className="text-xl sm:text-2xl font-black text-slate-900 leading-none">
              {displayCenter}
            </span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 truncate max-w-[90px]">
              {displaySub}
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 w-full space-y-1.5 text-xs">
          {slices.map((s, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`p-1.5 rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                hoveredIdx === i ? 'bg-slate-100 font-bold' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 truncate pr-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                <span className="truncate text-slate-800 text-[11px]">{s.label}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0 text-[11px]">
                <span className="font-bold text-slate-900">{s.value}</span>
                <span className="text-slate-400 font-semibold text-[10px]">({s.percentage}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. POWER BI PIE CHART (Interactive SVG)
// ============================================================================
export interface PowerBiPieChartProps {
  data: ChartDataItem[];
  title?: string;
  subtitle?: string;
  size?: number;
}

export const PowerBiPieChart: React.FC<PowerBiPieChartProps> = ({
  data,
  title,
  subtitle,
  size = 200,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;

  const radius = size / 2;
  const outerR = radius - 10;
  const cx = radius;
  const cy = radius;

  let cumulativeAngle = -Math.PI / 2;

  const slices = data.map((item, idx) => {
    const fraction = item.value / total;
    const angle = fraction * 2 * Math.PI;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle = endAngle;

    const isHovered = hoveredIdx === idx;
    const r = isHovered ? outerR + 4 : outerR;

    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);

    const largeArc = angle > Math.PI ? 1 : 0;
    const pathData = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const percentage = Math.round(fraction * 100);

    return {
      ...item,
      pathData,
      percentage,
    };
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3 flex flex-col justify-between">
      {title && (
        <div className="border-b border-slate-100 pb-2.5">
          <h4 className="text-xs sm:text-sm font-bold text-slate-900">{title}</h4>
          {subtitle && <p className="text-[11px] text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-1">
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="overflow-visible cursor-pointer">
            <g>
              {slices.map((slice, i) => (
                <path
                  key={i}
                  d={slice.pathData}
                  fill={slice.color}
                  stroke="#ffffff"
                  strokeWidth="2"
                  className="transition-all duration-200"
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  opacity={hoveredIdx === null || hoveredIdx === i ? 1 : 0.65}
                />
              ))}
            </g>
          </svg>
        </div>

        <div className="flex-1 w-full space-y-1.5 text-xs">
          {slices.map((s, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`p-1.5 rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                hoveredIdx === i ? 'bg-slate-100 font-bold' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 truncate pr-2">
                <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: s.color }} />
                <span className="truncate text-slate-800 text-[11px]">{s.label}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0 text-[11px]">
                <span className="font-bold text-slate-900">{s.value}</span>
                <span className="text-slate-400 font-semibold text-[10px]">({s.percentage}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. POWER BI CLUSTERED COLUMN & BAR CHART (Interactive SVG)
// ============================================================================
export interface BarGroupItem {
  category: string;
  sub?: string;
  series: {
    name: string;
    value: number;
    color: string;
  }[];
}

export interface PowerBiBarChartProps {
  data: BarGroupItem[];
  title?: string;
  subtitle?: string;
  benchmark?: number;
  benchmarkLabel?: string;
  unit?: string;
  height?: number;
}

export const PowerBiBarChart: React.FC<PowerBiBarChartProps> = ({
  data,
  title,
  subtitle,
  benchmark = 80,
  benchmarkLabel = 'NBA Benchmark (80%)',
  unit = '%',
  height = 240,
}) => {
  const [hoveredBar, setHoveredBar] = useState<{ catIndex: number; seriesIndex: number } | null>(null);

  const maxVal = 100;
  const paddingLeft = 40;
  const paddingRight = 15;
  const paddingTop = 25;
  const paddingBottom = 45;

  const chartWidth = 560;
  const chartHeight = height;

  const plotWidth = chartWidth - paddingLeft - paddingRight;
  const plotHeight = chartHeight - paddingTop - paddingBottom;

  const groupWidth = plotWidth / (data.length || 1);
  const seriesCount = data[0]?.series?.length || 1;
  const barWidth = Math.max(10, Math.min(26, (groupWidth * 0.75) / seriesCount));

  // Y-axis ticks
  const yTicks = [0, 25, 50, 75, 100];
  const benchmarkY = paddingTop + plotHeight - (benchmark / maxVal) * plotHeight;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-xs sm:text-sm font-bold text-slate-900">{title}</h4>
          {subtitle && <p className="text-[11px] text-slate-500 mt-0.5">{subtitle}</p>}
        </div>

        {/* Legend */}
        {data[0]?.series && (
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            {data[0].series.map((s, i) => (
              <span key={i} className="flex items-center gap-1.5 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: s.color }} />
                <span>{s.name}</span>
              </span>
            ))}
            {benchmark && (
              <span className="flex items-center gap-1.5 text-rose-600 font-semibold">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-rose-500" />
                <span>{benchmarkLabel}</span>
              </span>
            )}
          </div>
        )}
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full min-w-[500px] h-auto select-none"
        >
          {/* Grid lines & Y-axis labels */}
          {yTicks.map((tick) => {
            const y = paddingTop + plotHeight - (tick / maxVal) * plotHeight;
            return (
              <g key={tick}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={chartWidth - paddingRight}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="3 3"
                />
                <text
                  x={paddingLeft - 8}
                  y={y + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="#64748b"
                  fontWeight="600"
                >
                  {tick}{unit}
                </text>
              </g>
            );
          })}

          {/* Benchmark line */}
          {benchmark && (
            <g>
              <line
                x1={paddingLeft}
                y1={benchmarkY}
                x2={chartWidth - paddingRight}
                y2={benchmarkY}
                stroke="#f43f5e"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text
                x={chartWidth - paddingRight}
                y={benchmarkY - 4}
                textAnchor="end"
                fontSize="9"
                fill="#e11d48"
                fontWeight="bold"
              >
                {benchmarkLabel}
              </text>
            </g>
          )}

          {/* Bars */}
          {data.map((group, gIdx) => {
            const groupCenterX = paddingLeft + gIdx * groupWidth + groupWidth / 2;
            const totalBarsWidth = seriesCount * barWidth;
            const groupStartX = groupCenterX - totalBarsWidth / 2;

            return (
              <g key={gIdx}>
                {group.series.map((s, sIdx) => {
                  const x = groupStartX + sIdx * barWidth;
                  const barH = (s.value / maxVal) * plotHeight;
                  const y = paddingTop + plotHeight - barH;
                  const isHovered =
                    hoveredBar?.catIndex === gIdx && hoveredBar?.seriesIndex === sIdx;

                  return (
                    <g
                      key={sIdx}
                      onMouseEnter={() => setHoveredBar({ catIndex: gIdx, seriesIndex: sIdx })}
                      onMouseLeave={() => setHoveredBar(null)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={x}
                        y={y}
                        width={barWidth - 2}
                        height={Math.max(2, barH)}
                        rx="3"
                        fill={s.color}
                        opacity={isHovered ? 1 : 0.88}
                        className="transition-all duration-200"
                      />
                      {/* Value label on top of bar */}
                      <text
                        x={x + (barWidth - 2) / 2}
                        y={y - 4}
                        textAnchor="middle"
                        fontSize="9"
                        fill="#1e293b"
                        fontWeight="bold"
                      >
                        {s.value}
                      </text>
                    </g>
                  );
                })}

                {/* X-axis Category Label */}
                <text
                  x={groupCenterX}
                  y={chartHeight - paddingBottom + 16}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#0f172a"
                  fontWeight="bold"
                >
                  {group.category}
                </text>
                {group.sub && (
                  <text
                    x={groupCenterX}
                    y={chartHeight - paddingBottom + 28}
                    textAnchor="middle"
                    fontSize="8.5"
                    fill="#64748b"
                  >
                    {group.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// ============================================================================
// 5. POWER BI LINE & AREA CHART (Interactive Trend)
// ============================================================================
export interface LineSeriesItem {
  name: string;
  data: number[];
  color: string;
  areaColor?: string;
}

export interface PowerBiLineChartProps {
  labels: string[];
  series: LineSeriesItem[];
  title?: string;
  subtitle?: string;
  benchmark?: number;
  benchmarkLabel?: string;
  unit?: string;
  height?: number;
}

export const PowerBiLineChart: React.FC<PowerBiLineChartProps> = ({
  labels,
  series,
  title,
  subtitle,
  benchmark = 85,
  benchmarkLabel = 'Target Cutoff',
  unit = '%',
  height = 240,
}) => {
  const [hoveredPoint, setHoveredPoint] = useState<{ sIdx: number; pIdx: number } | null>(null);

  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 40;

  const chartWidth = 560;
  const chartHeight = height;

  const plotWidth = chartWidth - paddingLeft - paddingRight;
  const plotHeight = chartHeight - paddingTop - paddingBottom;

  const maxVal = 100;
  const xStep = plotWidth / (labels.length - 1 || 1);

  const yTicks = [0, 25, 50, 75, 100];
  const benchmarkY = paddingTop + plotHeight - (benchmark / maxVal) * plotHeight;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-xs sm:text-sm font-bold text-slate-900">{title}</h4>
          {subtitle && <p className="text-[11px] text-slate-500 mt-0.5">{subtitle}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          {series.map((s, i) => (
            <span key={i} className="flex items-center gap-1.5 text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              <span>{s.name}</span>
            </span>
          ))}
          {benchmark && (
            <span className="flex items-center gap-1.5 text-rose-600 font-semibold">
              <span className="w-3 h-0.5 border-t-2 border-dashed border-rose-500" />
              <span>{benchmarkLabel} ({benchmark}{unit})</span>
            </span>
          )}
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full min-w-[500px] h-auto select-none"
        >
          <defs>
            {series.map((s, i) => (
              <linearGradient key={i} id={`gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity="0.35" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.0" />
              </linearGradient>
            ))}
          </defs>

          {/* Grid lines */}
          {yTicks.map((tick) => {
            const y = paddingTop + plotHeight - (tick / maxVal) * plotHeight;
            return (
              <g key={tick}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={chartWidth - paddingRight}
                  y2={y}
                  stroke="#f1f5f9"
                  strokeWidth="1.5"
                />
                <text
                  x={paddingLeft - 8}
                  y={y + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="#64748b"
                  fontWeight="600"
                >
                  {tick}{unit}
                </text>
              </g>
            );
          })}

          {/* Benchmark line */}
          {benchmark && (
            <g>
              <line
                x1={paddingLeft}
                y1={benchmarkY}
                x2={chartWidth - paddingRight}
                y2={benchmarkY}
                stroke="#f43f5e"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            </g>
          )}

          {/* Lines and Areas */}
          {series.map((s, sIdx) => {
            const points = s.data.map((val, pIdx) => {
              const x = paddingLeft + pIdx * xStep;
              const y = paddingTop + plotHeight - (val / maxVal) * plotHeight;
              return { x, y, val };
            });

            // Smooth path line
            const pathD = points.reduce((acc, p, i, arr) => {
              if (i === 0) return `M ${p.x} ${p.y}`;
              const prev = arr[i - 1];
              const cpX1 = prev.x + (p.x - prev.x) / 2;
              const cpX2 = cpX1;
              return `${acc} C ${cpX1} ${prev.y}, ${cpX2} ${p.y}, ${p.x} ${p.y}`;
            }, '');

            const areaD = `${pathD} L ${points[points.length - 1].x} ${paddingTop + plotHeight} L ${points[0].x} ${paddingTop + plotHeight} Z`;

            return (
              <g key={sIdx}>
                {/* Area Fill */}
                <path d={areaD} fill={`url(#gradient-${sIdx})`} />

                {/* Stroke Line */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Points */}
                {points.map((p, pIdx) => {
                  const isHovered = hoveredPoint?.sIdx === sIdx && hoveredPoint?.pIdx === pIdx;
                  return (
                    <g
                      key={pIdx}
                      onMouseEnter={() => setHoveredPoint({ sIdx, pIdx })}
                      onMouseLeave={() => setHoveredPoint(null)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={isHovered ? 6 : 4}
                        fill="#ffffff"
                        stroke={s.color}
                        strokeWidth={isHovered ? 3 : 2}
                        className="transition-all duration-150"
                      />
                      {/* Value pill on point */}
                      <text
                        x={p.x}
                        y={p.y - 8}
                        textAnchor="middle"
                        fontSize="9"
                        fill="#0f172a"
                        fontWeight="bold"
                      >
                        {p.val}{unit}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* X-axis Labels */}
          {labels.map((lbl, i) => {
            const x = paddingLeft + i * xStep;
            return (
              <text
                key={i}
                x={x}
                y={chartHeight - paddingBottom + 20}
                textAnchor="middle"
                fontSize="10"
                fill="#475569"
                fontWeight="bold"
              >
                {lbl}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// ============================================================================
// 6. POWER BI SPEEDOMETER / RADIAL GAUGE
// ============================================================================
export interface PowerBiRadialGaugeProps {
  value: number;
  target?: number;
  min?: number;
  max?: number;
  title?: string;
  subtitle?: string;
  unit?: string;
  compact?: boolean;
}

export const PowerBiRadialGauge: React.FC<PowerBiRadialGaugeProps> = ({
  value,
  target = 85,
  min = 0,
  max = 100,
  title,
  subtitle,
  unit = '%',
  compact = true,
}) => {
  const width = compact ? 190 : 220;
  const height = compact ? 115 : 140;
  const cx = width / 2;
  const cy = height - 15;
  const r = compact ? 68 : 80;
  const strokeW = compact ? 12 : 16;

  // Percentage calculations
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  const targetPct = Math.max(0, Math.min(100, ((target - min) / (max - min)) * 100));

  // Needle angle in radians (-PI to 0)
  const needleAngle = -Math.PI + (pct / 100) * Math.PI;
  const needleLen = r - (compact ? 8 : 10);
  const needleX = cx + needleLen * Math.cos(needleAngle);
  const needleY = cy + needleLen * Math.sin(needleAngle);

  // Helper for arc segments
  const makeArcSegment = (pct1: number, pct2: number) => {
    const a1 = -Math.PI + (pct1 / 100) * Math.PI;
    const a2 = -Math.PI + (pct2 / 100) * Math.PI;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = pct2 - pct1 > 50 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`;
  };

  const isAhead = value >= target;

  return (
    <div className={`bg-white rounded-lg border border-slate-200 ${compact ? 'p-3' : 'p-4'} shadow-xs flex flex-col justify-between items-center text-center h-full`}>
      {title && (
        <div className="border-b border-slate-100 pb-1.5 w-full text-left">
          <h4 className="text-xs font-bold text-slate-900 truncate">{title}</h4>
          {subtitle && <p className="text-[10px] text-slate-500 truncate mt-0.5">{subtitle}</p>}
        </div>
      )}

      <div className="relative my-auto flex flex-col items-center">
        <svg width={width} height={height} className="overflow-visible select-none">
          {/* Segment 1: Deficit (<60%) */}
          <path d={makeArcSegment(0, 60)} fill="none" stroke="#fca5a5" strokeWidth={strokeW} strokeLinecap="round" />
          {/* Segment 2: Moderate (60-75%) */}
          <path d={makeArcSegment(60, 75)} fill="none" stroke="#fde047" strokeWidth={strokeW} />
          {/* Segment 3: Standard / Compliant (75-90%) */}
          <path d={makeArcSegment(75, 90)} fill="none" stroke="#93c5fd" strokeWidth={strokeW} />
          {/* Segment 4: Exemplary (90-100%) */}
          <path d={makeArcSegment(90, 100)} fill="none" stroke="#86efac" strokeWidth={strokeW} strokeLinecap="round" />

          {/* Target tick line */}
          {target && (
            <g>
              <line
                x1={cx + (r - strokeW / 2 - 4) * Math.cos(-Math.PI + (targetPct / 100) * Math.PI)}
                y1={cy + (r - strokeW / 2 - 4) * Math.sin(-Math.PI + (targetPct / 100) * Math.PI)}
                x2={cx + (r + strokeW / 2 + 4) * Math.cos(-Math.PI + (targetPct / 100) * Math.PI)}
                y2={cy + (r + strokeW / 2 + 4) * Math.sin(-Math.PI + (targetPct / 100) * Math.PI)}
                stroke="#dc2626"
                strokeWidth="2.5"
              />
            </g>
          )}

          {/* Center Hub & Needle */}
          <circle cx={cx} cy={cy} r={compact ? '5' : '6'} fill="#0f172a" />
          <line
            x1={cx}
            y1={cy}
            x2={needleX}
            y2={needleY}
            stroke="#0f172a"
            strokeWidth={compact ? '2.5' : '3'}
            strokeLinecap="round"
          />

          {/* Min & Max Labels */}
          <text x={cx - r} y={cy + 13} textAnchor="middle" fontSize="9" fill="#64748b" fontWeight="bold">
            {min}{unit}
          </text>
          <text x={cx + r} y={cy + 13} textAnchor="middle" fontSize="9" fill="#64748b" fontWeight="bold">
            {max}{unit}
          </text>
        </svg>

        {/* Value and Target Label */}
        <div className="-mt-2">
          <div className="text-xl font-black text-slate-900 leading-none">
            {value}{unit}
          </div>
          <div className="text-[10px] font-bold mt-1 text-slate-600 flex items-center justify-center gap-1.5">
            <span>Target: <strong className="text-blue-900">{target}{unit}</strong></span>
            <span className={`px-1.5 py-0.2 rounded text-[9px] font-extrabold ${isAhead ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
              {isAhead ? 'Compliant' : 'Shortfall'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
