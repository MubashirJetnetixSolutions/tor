"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Shirt,
  Tag,
  PoundSterling,
  Boxes,
  Truck,
  Layers,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react";
import { TorCard, StatusPill } from "@/components/TorUI";

export default function ProductViewPage() {
  return (
    <div className="space-y-4">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/product"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12px] text-[#C8C8D2] hover:text-white hover:border-[#3A3A48] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products</span>
          </Link>
          <h1 className="text-[20px] font-medium tracking-[-0.02em] text-white">
            Product View <span className="text-[#8B5CF6] font-mono">#1</span>
          </h1>
        </div>
        <StatusPill status="Active" tone="green" />
      </div>

      {/* 1. Product Details Card */}
      <TorCard className="p-5 sm:p-6 space-y-4">
        <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E] flex items-center gap-2">
          <Shirt className="w-4 h-4 text-[#A78BFA]" />
          <h2 className="text-[14px] font-medium text-white">Product Details</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Title / Name
            </div>
            <div className="text-[15px] font-medium text-white mt-1">
              Abercarn United Training Pack
            </div>
          </div>

          <div className="md:col-span-2 p-4 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Description
            </div>
            <p className="text-[13.5px] text-[#D4D4DC] leading-relaxed mt-1">
              Official Abercarn United training pack engineered with breathable
              moisture-wicking fabric, custom club crest, and reinforced
              stitching for matchday &amp; training sessions.
            </p>
          </div>
        </div>
      </TorCard>

      {/* 2. Images & Video + 3. Categorise Your Product */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <TorCard className="lg:col-span-7 p-5 sm:p-6 space-y-4">
          <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E] flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-[#A78BFA]" />
            <h2 className="text-[14px] font-medium text-white">
              Images &amp; Video
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { file: "abercarn-training-front.png", label: "Front View" },
              { file: "abercarn-training-back.png", label: "Back & Crest" },
            ].map((img) => (
              <div
                key={img.file}
                className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029] flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-[10px] bg-[#1A1A22] border border-[#282834] flex items-center justify-center text-[#A78BFA] shrink-0">
                  <Shirt className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-white truncate">
                    {img.label}
                  </div>
                  <div className="text-[11px] font-mono text-[#7E7E8A] truncate">
                    {img.file}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TorCard>

        <TorCard className="lg:col-span-5 p-5 sm:p-6 space-y-4">
          <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E] flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#A78BFA]" />
            <h2 className="text-[14px] font-medium text-white">
              Categorise Your Product
            </h2>
          </div>

          <div className="p-4 rounded-[12px] bg-[#141419] border border-[#202029] space-y-2.5">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Assigned Categories
            </div>
            <div className="flex flex-wrap gap-2">
              <StatusPill status="Training" tone="purple" />
              <StatusPill status="Club Kits" tone="neutral" />
            </div>
          </div>
        </TorCard>
      </div>

      {/* 4. Product Pricing + 6. Product Variation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <TorCard className="lg:col-span-5 p-5 sm:p-6 space-y-4">
          <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E] flex items-center gap-2">
            <PoundSterling className="w-4 h-4 text-[#97D44B]" />
            <h2 className="text-[14px] font-medium text-white">
              Product Pricing
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-[12px] bg-[#141419] border border-[#202029]">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Unit Price
              </div>
              <div className="text-[24px] font-medium text-white mt-1 tabular-nums">
                £64.00
              </div>
            </div>
            <div className="p-4 rounded-[12px] bg-[#141419] border border-[#202029]">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Zero-Rated VAT
              </div>
              <div className="mt-2">
                <StatusPill status="Standard VAT" tone="neutral" />
              </div>
            </div>
          </div>
        </TorCard>

        <TorCard className="lg:col-span-7 p-5 sm:p-6 space-y-4">
          <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#A78BFA]" />
            <h2 className="text-[14px] font-medium text-white">
              Product Variation
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-[12px] bg-[#141419] border border-[#202029]">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Size Options
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {["S", "M", "L", "XL", "XXL"].map((sz) => (
                  <span
                    key={sz}
                    className="px-2.5 py-0.5 rounded-[7px] bg-[#1A1A22] border border-[#282834] text-[12px] text-white font-medium"
                  >
                    {sz}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-4 rounded-[12px] bg-[#141419] border border-[#202029]">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Color Options
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {["Black / Gold", "Midnight Navy"].map((cl) => (
                  <span
                    key={cl}
                    className="px-2.5 py-0.5 rounded-[7px] bg-[#1A1A22] border border-[#282834] text-[12px] text-[#D4D4DC]"
                  >
                    {cl}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </TorCard>
      </div>

      {/* 5. Stock & Delivery Management */}
      <TorCard className="p-5 sm:p-6 space-y-4">
        <div className="px-4 py-2.5 rounded-[10px] bg-[#16161C] border border-[#24242E] flex items-center gap-2">
          <Boxes className="w-4 h-4 text-[#A78BFA]" />
          <h2 className="text-[14px] font-medium text-white">
            Stock &amp; Delivery Management
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              SKU
            </div>
            <div className="text-[14px] font-mono font-medium text-white mt-1">
              TOR-ABU-001
            </div>
          </div>

          <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Available Stock Quantity
            </div>
            <div className="text-[14px] font-medium text-[#97D44B] mt-1 tabular-nums">
              85 units
            </div>
          </div>

          <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Weight
            </div>
            <div className="text-[14px] font-medium text-white mt-1 tabular-nums">
              0.45 KG
            </div>
          </div>

          <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Specific Delivery Price
            </div>
            <div className="text-[14px] font-medium text-white mt-1 flex items-center gap-1.5 tabular-nums">
              <Truck className="w-3.5 h-3.5 text-[#A78BFA]" /> £4.50
            </div>
          </div>

          <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Delivery Address Required
            </div>
            <div className="text-[13.5px] font-medium text-white mt-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#97D44B]" /> Yes
              (Physical Shipment)
            </div>
          </div>

          <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
              Purchase When Out of Stock
            </div>
            <div className="text-[14px] font-medium text-[#D4D4DC] mt-1">
              No (Limit: 0)
            </div>
          </div>
        </div>
      </TorCard>
    </div>
  );
}
