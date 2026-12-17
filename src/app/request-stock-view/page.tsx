"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Shirt, Check, Send } from "lucide-react";
import { TorCard, StatusPill, PrimaryPurpleButton } from "@/components/TorUI";

const REQUEST_BLOCKS = [
  {
    productName: "Blue Performance Tee",
    rows: [
      { size: "XL", quantity: 12 },
      { size: "XS", quantity: 12 },
      { size: "XL", quantity: 12 },
      { size: "XS", quantity: 12 },
      { size: "XL", quantity: 12 },
      { size: "XS", quantity: 12 },
    ],
  },
  {
    productName: "Blue Performance Tee",
    rows: [
      { size: "XL", quantity: 12 },
      { size: "XS", quantity: 12 },
    ],
  },
];

export default function RequestStockViewPage() {
  const [status, setStatus] = useState<"Pending in" | "Confirmed">(
    "Pending in"
  );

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
            Request Stock
          </h1>
        </div>
        <StatusPill
          status={`Status : ${status}`}
          tone={status === "Confirmed" ? "green" : "amber"}
        />
      </div>

      {/* Status Banner */}
      <TorCard className="px-5 py-3 flex items-center justify-center">
        <span className="text-[13px] font-medium text-white flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              status === "Confirmed"
                ? "bg-[#97D44B] shadow-[0_0_8px_#97D44B]"
                : "bg-[#FBBF24] shadow-[0_0_8px_#FBBF24]"
            }`}
          />
          Status : {status}
        </span>
      </TorCard>

      {/* Request Header Details */}
      <TorCard className="p-5 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Request ID
            </div>
            <div className="text-[15px] font-mono font-medium text-white mt-1">
              #46789
            </div>
          </div>
          <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Manufacturer
            </div>
            <div className="text-[15px] font-medium text-white mt-1">
              David James
            </div>
          </div>
        </div>
      </TorCard>

      {/* Product Size & Quantity Blocks */}
      {REQUEST_BLOCKS.map((block, idx) => (
        <TorCard key={idx} className="p-5 sm:p-6">
          <div className="flex flex-col md:flex-row gap-5">
            <div className="w-28 h-28 rounded-[14px] bg-[#16161D] border border-[#262634] flex flex-col items-center justify-center gap-1.5 shrink-0">
              <Shirt className="w-10 h-10 text-[#A78BFA]" />
              <span className="text-[10.5px] text-[#D4D4DC] px-2 text-center truncate w-full">
                {block.productName}
              </span>
            </div>

            <div className="flex-1 space-y-2">
              <div className="grid grid-cols-2 gap-3 text-[11px] uppercase tracking-wider text-[#71717A] px-1">
                <span>Size</span>
                <span>Quantity</span>
              </div>
              {block.rows.map((r, rIdx) => (
                <div key={rIdx} className="grid grid-cols-2 gap-3">
                  <div className="px-3.5 py-2 rounded-[10px] bg-[#141419] border border-[#202029] text-[13px] font-medium text-white">
                    {r.size}
                  </div>
                  <div className="px-3.5 py-2 rounded-[10px] bg-[#141419] border border-[#202029] text-[13px] font-medium text-[#A78BFA] tabular-nums">
                    {r.quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TorCard>
      ))}

      {/* Bottom Action Bar */}
      <div className="flex justify-end gap-2.5 pt-1">
        <Link
          href="/stock"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[11px] bg-[#16161C] border border-[#252530] text-[12.5px] font-medium text-[#D4D4DC] hover:text-white hover:border-[#8B5CF6]"
        >
          <Send className="w-3.5 h-3.5 text-[#A78BFA]" />
          Ad hoc Request
        </Link>
        <PrimaryPurpleButton
          onClick={() => setStatus("Confirmed")}
          icon={<Check className="w-3.5 h-3.5" />}
        >
          {status === "Confirmed" ? "Confirmed" : "Confirm"}
        </PrimaryPurpleButton>
      </div>
    </div>
  );
}
