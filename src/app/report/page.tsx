"use client";

import React, { useState } from "react";
import { FileBarChart2, Download, Sparkles, TrendingUp } from "lucide-react";
import {
  TorCard,
  PrimaryPurpleButton,
  TrendPill,
  ActionArrowButton,
} from "@/components/TorUI";

const MONTHLY_BARS = [
  { month: "Oct", value: 52 },
  { month: "Nov", value: 68 },
  { month: "Dec", value: 94 },
  { month: "Jan", value: 64 },
  { month: "Feb", value: 78 },
  { month: "Mar", value: 88 },
  { month: "Apr", value: 96 },
];

const REPORTS = [
  {
    title: "Monthly Sales & Margin Report",
    desc: "SKU-level gross revenue, discounts, and net margin breakdown.",
    updated: "Updated 2h ago",
    size: "1.4 MB CSV",
  },
  {
    title: "Inventory Turnover & Deadstock",
    desc: "Warehouse velocity, reorder lead times, and aging stock analysis.",
    updated: "Updated today",
    size: "890 KB PDF",
  },
  {
    title: "Courier & Delivery SLA Audit",
    desc: "On-time delivery rates, COD return ratios, and zone cost efficiency.",
    updated: "Updated yesterday",
    size: "2.1 MB CSV",
  },
];

export default function ReportPage() {
  const [downloaded, setDownloaded] = useState<string | null>(null);

  const triggerDownload = (title: string) => {
    setDownloaded(title);
    setTimeout(() => setDownloaded(null), 2200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
            Report
          </h1>
          <p className="text-[12.5px] text-[#7E7E8A] mt-0.5">
            Executive revenue reports, AI forecasts, and downloadable audits.
          </p>
        </div>
        <PrimaryPurpleButton
          onClick={() => triggerDownload("Full Tor Bundle")}
          icon={<Download className="w-3.5 h-3.5" />}
        >
          {downloaded === "Full Tor Bundle"
            ? "Export Ready!"
            : "Export All Reports"}
        </PrimaryPurpleButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Monthly Revenue Bar Chart */}
        <TorCard className="lg:col-span-8 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-[14.5px] font-medium text-[#E4E4EC]">
                Monthly Revenue Performance
              </h2>
              <p className="text-[11.5px] text-[#7E7E8A] mt-0.5">
                Last 7 months normalized growth index
              </p>
            </div>
            <TrendPill value="+18.4% YoY" positive />
          </div>

          <div className="grid grid-cols-7 gap-3 items-end h-[200px] pt-4 px-2 tor-dot-grid rounded-[12px]">
            {MONTHLY_BARS.map((b, idx) => (
              <div
                key={b.month}
                className="flex flex-col items-center gap-2 h-full justify-end"
              >
                <span className="text-[11px] text-[#A1A1AA] tabular-nums">
                  ${b.value}k
                </span>
                <div
                  className={`w-full max-w-[38px] rounded-t-[8px] transition-all ${
                    idx === MONTHLY_BARS.length - 1
                      ? "bg-gradient-to-t from-[#7B4DF2] to-[#B087FF] shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                      : "bg-[#2C264A] hover:bg-[#4F428C]"
                  }`}
                  style={{ height: `${b.value}%` }}
                />
                <span className="text-[11px] text-[#7E7E8A] pb-1">
                  {b.month}
                </span>
              </div>
            ))}
          </div>
        </TorCard>

        {/* AI Summary Card */}
        <TorCard className="lg:col-span-4 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#A78BFA]">
                <Sparkles className="w-4 h-4" /> Tor AI Summary
              </span>
              <ActionArrowButton />
            </div>
            <div className="text-[32px] font-normal text-white tabular-nums">
              $540.2k
            </div>
            <div className="text-[12px] text-[#7E7E8A] mt-1">
              Projected Q2 Gross Volume
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="p-3 rounded-[12px] bg-[#16161B] border border-[#23232C] flex items-center justify-between text-[12px]">
                <span className="text-[#A1A1AA]">Conversion Lift</span>
                <span className="text-[#97D44B] font-medium flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +4.2%
                </span>
              </div>
              <div className="p-3 rounded-[12px] bg-[#16161B] border border-[#23232C] flex items-center justify-between text-[12px]">
                <span className="text-[#A1A1AA]">Avg Order Value</span>
                <span className="text-white font-medium tabular-nums">
                  $134.80
                </span>
              </div>
            </div>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-[#8A8A96]">
            Morning campaign cohorts generated 60% of repeat purchases across
            electronics &amp; workspace SKUs.
          </p>
        </TorCard>
      </div>

      {/* Report Downloads */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {REPORTS.map((r) => (
          <TorCard key={r.title} className="p-5 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-[10px] bg-[#17171E] border border-[#252530] flex items-center justify-center text-[#A78BFA] mb-3">
                <FileBarChart2 className="w-4 h-4" />
              </div>
              <h3 className="text-[14.5px] font-medium text-white">
                {r.title}
              </h3>
              <p className="text-[12px] text-[#858592] mt-1 leading-relaxed">
                {r.desc}
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-[#1B1B22] flex items-center justify-between">
              <span className="text-[11px] text-[#6E6E7A]">
                {r.updated} • {r.size}
              </span>
              <button
                type="button"
                onClick={() => triggerDownload(r.title)}
                className="px-3 py-1.5 rounded-[8px] bg-[#16161C] border border-[#252530] text-[11.5px] text-white hover:border-[#8B5CF6] cursor-pointer"
              >
                {downloaded === r.title ? "Downloaded" : "Download"}
              </button>
            </div>
          </TorCard>
        ))}
      </div>
    </div>
  );
}
