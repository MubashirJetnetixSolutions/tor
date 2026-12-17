"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Shirt, Pencil } from "lucide-react";
import { TorCard, StatusPill } from "@/components/TorUI";

const STOCK_METRICS = [
  { label: "Available", value: "2", tone: "text-[#97D44B]" },
  { label: "On Hand", value: "3", tone: "text-white" },
  { label: "Committed", value: "5", tone: "text-[#B4B4BE]" },
  { label: "Incoming", value: "4", tone: "text-[#A78BFA]" },
  { label: "HQ", value: "4", tone: "text-white" },
  { label: "Location Storage", value: "3", tone: "text-white" },
  { label: "Dy Warehouse", value: "2", tone: "text-white" },
];

export default function ManageStockViewPage() {
  return (
    <div className="space-y-4">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/stock"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12px] text-[#C8C8D2] hover:text-white hover:border-[#3A3A48] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Stock</span>
          </Link>
          <h1 className="text-[20px] font-medium tracking-[-0.02em] text-white">
            Manage Stock
          </h1>
        </div>
        <StatusPill status="Status : Available" tone="green" />
      </div>

      {/* Status Banner */}
      <TorCard className="px-5 py-3 flex items-center justify-center">
        <span className="text-[13px] font-medium text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#97D44B] shadow-[0_0_8px_#97D44B]" />
          Status : Available
        </span>
      </TorCard>

      {/* Product Overview Card */}
      <TorCard className="p-5 sm:p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
          <div className="w-24 h-24 rounded-[14px] bg-[#16161D] border border-[#262634] flex flex-col items-center justify-center gap-1.5 shrink-0">
            <Shirt className="w-9 h-9 text-[#A78BFA]" />
            <span className="text-[10px] text-[#9A9AA6] px-2 text-center truncate w-full">
              Blue Performance Tee
            </span>
          </div>

          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Product ID
              </div>
              <div className="text-[14.5px] font-mono font-medium text-white mt-1">
                #475689
              </div>
            </div>
            <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Product Name
              </div>
              <div className="text-[14.5px] font-medium text-white mt-1">
                Blue Performance Tee
              </div>
            </div>
            <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Price
              </div>
              <div className="text-[14.5px] font-medium text-[#97D44B] mt-1 tabular-nums">
                $324.4
              </div>
            </div>
          </div>
        </div>
      </TorCard>

      {/* Description Card */}
      <TorCard className="p-5 sm:p-6">
        <div className="text-[11px] uppercase tracking-wider text-[#71717A] mb-1.5">
          Description
        </div>
        <p className="text-[13.5px] text-[#D4D4DC] leading-relaxed">
          Lightweight breathable performance training tee crafted with
          moisture-wicking technical fabric and reinforced seams for daily
          club training sessions.
        </p>
      </TorCard>

      {/* Warehouse & Stock Quantities */}
      <TorCard className="p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {STOCK_METRICS.map((m) => (
            <div
              key={m.label}
              className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]"
            >
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                {m.label}
              </div>
              <div className={`text-[20px] font-medium mt-1 tabular-nums ${m.tone}`}>
                {m.value}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <Link
            href="/stock"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#17171E] border border-[#282834] text-[12.5px] font-medium text-white hover:border-[#8B5CF6] transition-colors"
          >
            <Pencil className="w-3.5 h-3.5 text-[#A78BFA]" />
            Edit
          </Link>
        </div>
      </TorCard>
    </div>
  );
}
