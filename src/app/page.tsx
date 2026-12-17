"use client";

import React, { useState } from "react";
import {
  Users,
  UserPlus,
  Clock,
  Calendar,
  ChevronDown,
  Forward,
  X,
  AlertCircle,
  Lightbulb,
  Info,
  Sparkles,
} from "lucide-react";
import {
  TorCard,
  TrendPill,
  ActionArrowButton,
  PrimaryPurpleButton,
} from "@/components/TorUI";
import {
  ActiveUsersChart,
  AudienceDonutChart,
  QualityScoreGauge,
} from "@/components/DashboardCharts";

// 7 columns (Sun..Sat) x 7 rows (6pm..00am) matching mockup heatmap pattern
// 0 = hatched (<500), 1 = mid purple (>1000), 2 = bright purple (>5000)
const HEATMAP_ROWS: { time: string; cells: number[] }[] = [
  { time: "6pm", cells: [0, 2, 1, 1, 2, 1, 0] },
  { time: "8pm", cells: [1, 0, 2, 1, 0, 2, 1] },
  { time: "4am", cells: [2, 1, 2, 1, 2, 0, 0] },
  { time: "12am", cells: [2, 1, 1, 2, 0, 2, 1] },
  { time: "8am", cells: [1, 2, 0, 1, 2, 2, 1] },
  { time: "4am", cells: [2, 1, 0, 1, 2, 1, 1] },
  { time: "00am", cells: [2, 2, 1, 2, 1, 1, 0] },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const GENDER_DATA: Record<
  string,
  { total: string; rows: { label: string; pct: string; dot: string }[] }
> = {
  "All Genders": {
    total: "201k",
    rows: [
      { label: "18 - 24 years", pct: "40%", dot: "#6B6B76" },
      { label: "25 - 40 years", pct: "25%", dot: "#584C96" },
      { label: "41 - 55 years", pct: "20%", dot: "#7664D8" },
      { label: "56 - 65 years", pct: "10%", dot: "#8F7DF2" },
      { label: "Other", pct: "5%", dot: "#9D8BF4" },
    ],
  },
  Female: {
    total: "112k",
    rows: [
      { label: "18 - 24 years", pct: "44%", dot: "#6B6B76" },
      { label: "25 - 40 years", pct: "26%", dot: "#584C96" },
      { label: "41 - 55 years", pct: "18%", dot: "#7664D8" },
      { label: "56 - 65 years", pct: "8%", dot: "#8F7DF2" },
      { label: "Other", pct: "4%", dot: "#9D8BF4" },
    ],
  },
  Male: {
    total: "89k",
    rows: [
      { label: "18 - 24 years", pct: "35%", dot: "#6B6B76" },
      { label: "25 - 40 years", pct: "24%", dot: "#584C96" },
      { label: "41 - 55 years", pct: "23%", dot: "#7664D8" },
      { label: "56 - 65 years", pct: "12%", dot: "#8F7DF2" },
      { label: "Other", pct: "6%", dot: "#9D8BF4" },
    ],
  },
};

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState("March 1 - April 1");
  const [dateMenuOpen, setDateMenuOpen] = useState(false);
  const [genderFilter, setGenderFilter] = useState("All Genders");
  const [genderMenuOpen, setGenderMenuOpen] = useState(false);
  const [showComparison, setShowComparison] = useState(true);
  const [sharedToast, setSharedToast] = useState(false);

  const audience = GENDER_DATA[genderFilter];

  const handleShare = () => {
    setSharedToast(true);
    setTimeout(() => setSharedToast(false), 2600);
  };

  return (
    <div className="space-y-4">
      {/* Page Title & Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
          Tor Data AI Overview
        </h1>

        <div className="flex items-center gap-2.5 relative">
          {/* Date Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setDateMenuOpen((p) => !p)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[11px] bg-[#101013] border border-[#1E1E25] text-[12.5px] text-[#D4D4DC] hover:border-[#2E2E38] transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#8A8A96]" />
              <span>{dateRange}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#8A8A96]" />
            </button>

            {dateMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-44 rounded-[12px] bg-[#141418] border border-[#24242E] p-1 shadow-xl z-20">
                {["March 1 - April 1", "April 1 - May 1", "Last 90 Days"].map(
                  (opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setDateRange(opt);
                        setDateMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-[8px] text-[12px] ${
                        dateRange === opt
                          ? "bg-[#8B5CF6]/20 text-white"
                          : "text-[#9A9AA6] hover:bg-[#1C1C23] hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          <PrimaryPurpleButton
            onClick={handleShare}
            icon={<Forward className="w-3.5 h-3.5" />}
          >
            {sharedToast ? "Link copied!" : "Share report"}
          </PrimaryPurpleButton>
        </div>
      </div>

      {/* Upper 12-Col Bento Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left 9 Columns */}
        <div className="xl:col-span-9 flex flex-col gap-4">
          {/* 3 KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* KPI 1 */}
            <TorCard className="p-5 flex flex-col justify-between min-h-[126px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-[9px] bg-[#17171D] border border-[#24242D] flex items-center justify-center text-[#A1A1AA]">
                    <Users className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[13.5px] font-normal text-[#C8C8D2]">
                    Total Active Users
                  </span>
                </div>
                <ActionArrowButton label="Total active users details" />
              </div>
              <div className="flex items-center gap-3 mt-5">
                <span className="text-[35px] font-normal tracking-[-0.03em] leading-none text-white tabular-nums">
                  200.9k
                </span>
                <TrendPill value="+6%" positive />
              </div>
            </TorCard>

            {/* KPI 2 */}
            <TorCard className="p-5 flex flex-col justify-between min-h-[126px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-[9px] bg-[#17171D] border border-[#24242D] flex items-center justify-center text-[#A1A1AA]">
                    <UserPlus className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[13.5px] font-normal text-[#C8C8D2]">
                    New Users
                  </span>
                </div>
                <ActionArrowButton label="New users details" />
              </div>
              <div className="flex items-center gap-3 mt-5">
                <span className="text-[35px] font-normal tracking-[-0.03em] leading-none text-white tabular-nums">
                  74.2k
                </span>
                <TrendPill value="-4%" positive={false} />
              </div>
            </TorCard>

            {/* KPI 3 */}
            <TorCard className="p-5 flex flex-col justify-between min-h-[126px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-[9px] bg-[#17171D] border border-[#24242D] flex items-center justify-center text-[#A1A1AA]">
                    <Clock className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[13.5px] font-normal text-[#C8C8D2]">
                    Engagement Time
                  </span>
                </div>
                <ActionArrowButton label="Engagement time details" />
              </div>
              <div className="flex items-center gap-3 mt-5">
                <span className="text-[35px] font-normal tracking-[-0.03em] leading-none text-white tabular-nums">
                  13.2m
                </span>
                <TrendPill value="+12%" positive />
              </div>
            </TorCard>
          </div>

          {/* Active Users Chart + AI-derived Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
            <TorCard
              className={`${
                showComparison ? "lg:col-span-7" : "lg:col-span-12"
              } p-5 flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[14.5px] font-medium text-[#E4E4EC]">
                  Active Users
                </h2>
                {!showComparison && (
                  <button
                    type="button"
                    onClick={() => setShowComparison(true)}
                    className="text-[11.5px] text-[#A78BFA] hover:underline"
                  >
                    Restore AI Comparison
                  </button>
                )}
              </div>
              <ActiveUsersChart />
            </TorCard>

            {showComparison && (
              <TorCard className="lg:col-span-5 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-[14.5px] font-medium text-[#E4E4EC]">
                      AI-derived Comparison
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowComparison(false)}
                      className="text-[#7A7A86] hover:text-white transition-colors"
                      aria-label="Dismiss comparison"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Engagement & Satisfaction Columns */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Engagement (82) */}
                    <div>
                      <div className="text-[28px] font-normal tracking-tight text-white leading-none tabular-nums">
                        82
                      </div>
                      <div className="text-[11.5px] text-[#7E7E8A] mt-1 mb-3">
                        Engagement
                      </div>
                      <div className="space-y-[5px]">
                        {Array.from({ length: 9 }).map((_, idx) => {
                          const lit = idx >= 2; // 7 green bars from bottom
                          return (
                            <div
                              key={idx}
                              className={`h-[9px] rounded-[3px] ${
                                lit
                                  ? "bg-gradient-to-r from-[#86D93B] to-[#A6EB54]"
                                  : "bg-[#1C1C23]"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {/* Satisfaction (41) */}
                    <div>
                      <div className="text-[28px] font-normal tracking-tight text-white leading-none tabular-nums">
                        41
                      </div>
                      <div className="text-[11.5px] text-[#7E7E8A] mt-1 mb-3">
                        Satisfaction
                      </div>
                      <div className="space-y-[5px]">
                        {Array.from({ length: 9 }).map((_, idx) => {
                          const lit = idx >= 5; // 4 coral bars from bottom
                          return (
                            <div
                              key={idx}
                              className={`h-[9px] rounded-[3px] ${
                                lit
                                  ? "bg-gradient-to-r from-[#D54020] to-[#EE5B38]"
                                  : "bg-[#1C1C23]"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Warning Callout */}
                <div className="mt-4 p-3 rounded-[12px] bg-[#16161B] border border-[#23232C] flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-[8px] bg-[#22222A] flex items-center justify-center shrink-0 mt-0.5 text-[#D4D4DC]">
                    <AlertCircle className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-[11px] leading-[1.45] text-[#9A9AA6]">
                    <span className="text-white font-medium">Warning:</span>{" "}
                    Users are willing to engage, but experience does not
                    consistently meet expectations.
                  </p>
                </div>
              </TorCard>
            )}
          </div>
        </div>

        {/* Right 3 Columns: User Activity Heatmap */}
        <TorCard className="xl:col-span-3 p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-[14.5px] font-medium text-[#E4E4EC] mb-3">
              User Activity Heatmap
            </h2>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-[10.5px] text-[#8A8A96] mb-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[3px] tor-hatch border border-[#2C2C36]" />
                &lt;500 users
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-[#463E71]" />
                &gt;1000 users
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-[#8571EC]" />
                &gt;5000 users
              </span>
            </div>

            {/* Heatmap Matrix */}
            <div className="space-y-[5px]">
              {HEATMAP_ROWS.map((row, rIdx) => (
                <div
                  key={rIdx}
                  className="grid grid-cols-[32px_repeat(7,1fr)] items-center gap-[5px]"
                >
                  <span className="text-[10px] text-[#6E6E7A] text-right pr-1">
                    {row.time}
                  </span>
                  {row.cells.map((val, cIdx) => (
                    <div
                      key={cIdx}
                      title={`${DAYS[cIdx]} ${row.time}: ${
                        val === 2
                          ? ">5000 users"
                          : val === 1
                          ? ">1000 users"
                          : "<500 users"
                      }`}
                      className={`aspect-square rounded-[4px] transition-transform hover:scale-105 ${
                        val === 2
                          ? "bg-[#8571EC]"
                          : val === 1
                          ? "bg-[#463E71]"
                          : "tor-hatch"
                      }`}
                    />
                  ))}
                </div>
              ))}

              {/* Day Labels */}
              <div className="grid grid-cols-[32px_repeat(7,1fr)] items-center gap-[5px] pt-1">
                <span />
                {DAYS.map((d) => (
                  <span
                    key={d}
                    className="text-[10px] text-[#6E6E7A] text-center"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            {/* Segmented Time Bar */}
            <div className="mt-4 h-[4px] rounded-full bg-[#24242D] overflow-hidden flex gap-1">
              <div className="w-[28%] bg-[#8571EC] rounded-full" />
              <div className="w-[60%] bg-[#97D44B] rounded-full" />
              <div className="w-[12%] bg-[#343440] rounded-full" />
            </div>

            {/* Time Breakdown Stats */}
            <div className="grid grid-cols-3 gap-2 mt-3">
              <div>
                <div className="text-[15px] font-medium text-white tabular-nums">
                  28%
                </div>
                <div className="text-[10px] text-[#7E7E8A]">Day time</div>
              </div>
              <div>
                <div className="text-[15px] font-medium text-white tabular-nums">
                  60%
                </div>
                <div className="text-[10px] text-[#7E7E8A]">Morning time</div>
              </div>
              <div>
                <div className="text-[15px] font-medium text-white tabular-nums">
                  12%
                </div>
                <div className="text-[10px] text-[#7E7E8A]">Evening time</div>
              </div>
            </div>
          </div>

          {/* AI Forecast Box */}
          <div className="mt-4 p-3 rounded-[12px] bg-[#16161B] border border-[#23232C] flex items-start gap-2.5">
            <span className="w-6 h-6 rounded-[8px] bg-[#22222A] flex items-center justify-center shrink-0 mt-0.5 text-[#D4D4DC]">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <p className="text-[11px] leading-[1.45] text-[#9A9AA6]">
              <span className="text-white font-medium">AI forecast:</span> Based
              on current visit patterns, morning usage may grow by +6–9%, while
              evening engagement is likely to continue declining.
            </p>
          </div>
        </TorCard>
      </div>

      {/* Bottom 3-Card Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Card 1: Insights Purple Gradient Card */}
        <div className="xl:col-span-3 rounded-[18px] p-5 relative overflow-hidden flex flex-col justify-between min-h-[210px] cursor-pointer bg-gradient-to-br from-[#7B4DF2] via-[#8F5CF5] to-[#B087FF] border border-[#C6A4FF]/30 shadow-[0_10px_35px_rgba(123,77,242,0.25)]">
          {/* Decorative Sparkle Dots */}
          <div className="pointer-events-none absolute top-4 right-5 opacity-70">
            <div className="w-1.5 h-1.5 rounded-full bg-white/80 mb-2 ml-6" />
            <div className="w-1 h-1 rounded-full bg-white/60 ml-2" />
            <div className="w-2 h-2 rounded-full bg-white/40 mt-2 ml-8" />
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-[11px] font-medium text-white border border-white/15">
              <Lightbulb className="w-3 h-3" />
              Insights
            </span>

            <p className="mt-4 text-[17.5px] leading-[1.38] font-normal text-white tracking-[-0.01em]">
              Improve{" "}
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-white text-[#7B4DF2] font-semibold text-[15px] mx-0.5 shadow-sm">
                32%
              </span>{" "}
              in morning engagement showing stronger routine adoption across
              active users.
            </p>
          </div>

          {/* 10-Block Progress Indicator */}
          <div className="grid grid-cols-10 gap-1.5 mt-5">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className={`h-[14px] rounded-[4px] ${
                  idx < 4 ? "bg-white" : "bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Card 2: Audience */}
        <TorCard className="xl:col-span-5 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14.5px] font-medium text-[#E4E4EC]">
              Audience
            </h2>

            <div className="relative">
              <button
                type="button"
                onClick={() => setGenderMenuOpen((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#141418] border border-[#24242D] text-[11.5px] text-[#D4D4DC] hover:border-[#343442] cursor-pointer"
              >
                <span>{genderFilter}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#7E7E8A]" />
              </button>
              {genderMenuOpen && (
                <div className="absolute right-0 mt-1 w-32 rounded-[10px] bg-[#141418] border border-[#24242E] p-1 shadow-xl z-20">
                  {Object.keys(GENDER_DATA).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        setGenderFilter(g);
                        setGenderMenuOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-[7px] text-[11.5px] ${
                        genderFilter === g
                          ? "bg-[#8B5CF6]/20 text-white"
                          : "text-[#9A9AA6] hover:bg-[#1C1C23] hover:text-white"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5 my-1">
            <AudienceDonutChart totalLabel={audience.total} />

            <div className="flex-1 w-full space-y-2">
              {audience.rows.map((r) => (
                <div
                  key={r.label}
                  className="flex items-center justify-between text-[12px]"
                >
                  <span className="flex items-center gap-2 text-[#A1A1AA]">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: r.dot }}
                    />
                    <span>{r.label}</span>
                  </span>
                  <span className="font-medium text-white tabular-nums">
                    {r.pct}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 p-3 rounded-[12px] bg-[#16161B] border border-[#23232C] flex items-start gap-2.5">
            <span className="w-6 h-6 rounded-[8px] bg-[#22222A] flex items-center justify-center shrink-0 mt-0.5 text-[#D4D4DC]">
              <Info className="w-3.5 h-3.5" />
            </span>
            <p className="text-[11px] leading-[1.45] text-[#9A9AA6]">
              <span className="text-white font-medium">AI note:</span> The
              audience is skewed toward younger, habit-driven users.
            </p>
          </div>
        </TorCard>

        {/* Card 3: Quality Score */}
        <TorCard className="xl:col-span-4 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h2 className="text-[14.5px] font-medium text-[#E4E4EC]">
              Quality Score
            </h2>
            <ActionArrowButton label="Quality score details" />
          </div>

          <div className="flex-1 flex items-center justify-center">
            <QualityScoreGauge score={64} />
          </div>
        </TorCard>
      </div>
    </div>
  );
}
