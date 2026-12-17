"use client";

import React, { useState } from "react";

const ACTIVE_USER_POINTS = [
  { day: 1, val: 48 },
  { day: 3, val: 100 },
  { day: 5, val: 100 },
  { day: 7, val: 48 },
  { day: 9, val: 100 },
  { day: 11, val: 101 },
  { day: 13, val: 101 },
  { day: 15, val: 155 },
  { day: 17, val: 155 },
  { day: 19, val: 215 },
  { day: 21, val: 215 },
  { day: 23, val: 162 },
  { day: 25, val: 162 },
  { day: 27, val: 100 },
  { day: 29, val: 100 },
  { day: 31, val: 145 },
];

export function ActiveUsersChart() {
  const [selectedDay, setSelectedDay] = useState<number>(11);

  const width = 560;
  const height = 215;
  const padLeft = 36;
  const padRight = 12;
  const padTop = 26;
  const padBottom = 26;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (idx: number) =>
    padLeft + (idx / (ACTIVE_USER_POINTS.length - 1)) * plotW;
  const getY = (val: number) => padTop + plotH - (val / 250) * plotH;

  // Build smooth path through points
  const coords = ACTIVE_USER_POINTS.map((p, idx) => ({
    ...p,
    x: getX(idx),
    y: getY(p.val),
  }));

  const buildSmoothPath = (pts: typeof coords) => {
    if (pts.length === 0) return "";
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cpx1 = p0.x + (p1.x - p0.x) * 0.45;
      const cpx2 = p0.x + (p1.x - p0.x) * 0.55;
      d += ` C ${cpx1} ${p0.y}, ${cpx2} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const linePath = buildSmoothPath(coords);
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${
    padTop + plotH
  } L ${coords[0].x} ${padTop + plotH} Z`;

  const selectedPoint =
    coords.find((c) => c.day === selectedDay) || coords[5];

  const yTicks = [250, 200, 150, 100, 50, 0];

  return (
    <div className="relative w-full select-none">
      <div className="relative rounded-[12px] tor-dot-grid overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
        >
          <defs>
            <linearGradient id="torAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
              <stop offset="65%" stopColor="#5B46A8" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#101013" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="torHighlightCol" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.06" />
            </linearGradient>
            <filter id="torLineGlow" x="-10%" y="-20%" width="120%" height="140%">
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="3"
                floodColor="#FFFFFF"
                floodOpacity="0.45"
              />
            </filter>
          </defs>

          {/* Y-axis labels */}
          {yTicks.map((t) => {
            const y = getY(t);
            return (
              <g key={t}>
                <text
                  x={28}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-[#6E6E7A] text-[10px] font-normal"
                >
                  {t}k
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          <path d={areaPath} fill="url(#torAreaGrad)" />

          {/* Vertical Highlight Pill Behind Selected Day */}
          <rect
            x={selectedPoint.x - 13}
            y={selectedPoint.y - 4}
            width={26}
            height={padTop + plotH - selectedPoint.y + 8}
            rx={13}
            fill="url(#torHighlightCol)"
          />

          {/* Glowing White Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={2}
            strokeLinecap="round"
            filter="url(#torLineGlow)"
          />

          {/* Interactive Hit Targets */}
          {coords.map((pt) => (
            <g
              key={pt.day}
              className="cursor-pointer"
              onClick={() => setSelectedDay(pt.day)}
            >
              <rect
                x={pt.x - 12}
                y={padTop}
                width={24}
                height={plotH}
                fill="transparent"
              />
            </g>
          ))}

          {/* Selected Point Dot */}
          <circle
            cx={selectedPoint.x}
            cy={selectedPoint.y}
            r={3.5}
            fill="#FFFFFF"
          />

          {/* Floating Value Pill Badge (e.g. 101k) */}
          <g transform={`translate(${selectedPoint.x}, ${selectedPoint.y - 24})`}>
            <rect
              x={-22}
              y={-12}
              width={44}
              height={22}
              rx={11}
              fill="#FFFFFF"
            />
            <text
              x={0}
              y={3}
              textAnchor="middle"
              className="fill-[#09090B] text-[10.5px] font-semibold"
            >
              {selectedPoint.val}k
            </text>
          </g>

          {/* X-axis day numbers */}
          {coords.map((pt) => {
            const isSelected = pt.day === selectedPoint.day;
            return (
              <g
                key={`x-${pt.day}`}
                className="cursor-pointer"
                onClick={() => setSelectedDay(pt.day)}
              >
                {isSelected && (
                  <circle
                    cx={pt.x}
                    cy={height - 10}
                    r={10}
                    fill="#1D1D24"
                    stroke="#2E2E38"
                    strokeWidth={1}
                  />
                )}
                <text
                  x={pt.x}
                  y={height - 6.5}
                  textAnchor="middle"
                  className={`text-[10px] ${
                    isSelected
                      ? "fill-white font-semibold"
                      : "fill-[#6E6E7A] font-normal"
                  }`}
                >
                  {pt.day}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function AudienceDonutChart({ totalLabel }: { totalLabel: string }) {
  // 5 segments matching 40%, 25%, 20%, 10%, 5%
  const segments = [
    { pct: 40, color: "#9D8BF4", label: "18 - 24" },
    { pct: 25, color: "#584C96", label: "25 - 40" },
    { pct: 20, color: "#322B59", label: "41 - 55" },
    { pct: 10, color: "#23232C", label: "56 - 65" },
    { pct: 5, color: "#191920", label: "Other" },
  ];

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  let offsetAcc = 0;

  return (
    <div className="relative w-[142px] h-[142px] shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
        {segments.map((seg, i) => {
          const gap = 3.5;
          const dashLen = Math.max(
            0,
            (seg.pct / 100) * circumference - gap
          );
          const dashArray = `${dashLen} ${circumference - dashLen}`;
          const dashOffset = -offsetAcc;
          offsetAcc += (seg.pct / 100) * circumference;

          return (
            <circle
              key={i}
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={18}
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              strokeLinecap="butt"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-[22px] font-medium tracking-tight text-white leading-none tabular-nums">
          {totalLabel}
        </span>
        <span className="text-[11px] text-[#7E7E8A] mt-1">Total</span>
      </div>
    </div>
  );
}

export function QualityScoreGauge({ score = 64 }: { score?: number }) {
  const totalTicks = 21;
  const activeTicks = Math.round((score / 100) * totalTicks);
  const startAngle = -195;
  const endAngle = 15;
  const step = (endAngle - startAngle) / (totalTicks - 1);

  return (
    <div className="relative w-full flex flex-col items-center justify-center pt-2">
      <svg viewBox="0 0 260 155" className="w-full max-w-[260px] h-auto">
        {Array.from({ length: totalTicks }).map((_, idx) => {
          const angleDeg = startAngle + idx * step;
          const angleRad = (angleDeg * Math.PI) / 180;
          const cx = 130;
          const cy = 128;
          const innerR = 72;
          const outerR = 104;

          const x1 = cx + innerR * Math.cos(angleRad);
          const y1 = cy + innerR * Math.sin(angleRad);
          const x2 = cx + outerR * Math.cos(angleRad);
          const y2 = cy + outerR * Math.sin(angleRad);

          const isActive = idx < activeTicks;

          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isActive ? "#9580F5" : "#22222B"}
              strokeWidth={9}
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      <div className=" -mt-16 flex flex-col items-center text-center pb-2">
        <span className="text-[34px] font-normal tracking-[-0.03em] leading-none text-white tabular-nums">
          {score}%
        </span>
        <span className="text-[11.5px] text-[#7E7E8A] mt-1.5">
          Average Score
        </span>
      </div>
    </div>
  );
}
