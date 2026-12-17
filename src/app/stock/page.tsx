"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Boxes,
  AlertTriangle,
  Truck,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  UploadCloud,
} from "lucide-react";
import {
  TorCard,
  StatusPill,
  ActionArrowButton,
  PrimaryPurpleButton,
  TorModal,
  torInputClass,
} from "@/components/TorUI";

interface ManageStockRow {
  productId: number;
  productName: string;
  size: string;
  available: number;
  onHand: number;
  committed: number;
  incoming: number;
  hq: number;
  locationStorage: number;
  dyWarehouse: number;
}

interface RequestStockRow {
  id: string;
  date: string;
  requestId: string;
  manufacturer: string;
  shippingCarrier: string;
  status: "Pending out" | "In Progress";
}

const INITIAL_MANAGE_STOCK: ManageStockRow[] = [
  {
    productId: 1,
    productName: "Blue Performance Tee",
    size: "XL",
    available: 1,
    onHand: 3,
    committed: 8,
    incoming: 10,
    hq: 5,
    locationStorage: 5,
    dyWarehouse: 38,
  },
  {
    productId: 2,
    productName: "Abercarn United Training Pack",
    size: "L",
    available: 14,
    onHand: 18,
    committed: 4,
    incoming: 12,
    hq: 6,
    locationStorage: 8,
    dyWarehouse: 24,
  },
  {
    productId: 3,
    productName: "Albion Rovers Match Kit",
    size: "M",
    available: 9,
    onHand: 11,
    committed: 2,
    incoming: 15,
    hq: 4,
    locationStorage: 7,
    dyWarehouse: 30,
  },
];

const INITIAL_REQUEST_STOCK: RequestStockRow[] = [
  {
    id: "req-1",
    date: "Feb, 22 2024",
    requestId: "#46789",
    manufacturer: "David James",
    shippingCarrier: "DPD",
    status: "Pending out",
  },
  {
    id: "req-2",
    date: "Feb, 22 2024",
    requestId: "#46790",
    manufacturer: "David James",
    shippingCarrier: "DPD",
    status: "Pending out",
  },
  {
    id: "req-3",
    date: "Feb, 22 2024",
    requestId: "#46791",
    manufacturer: "David James",
    shippingCarrier: "DPD",
    status: "In Progress",
  },
];

export default function StockPage() {
  const [activeTab, setActiveTab] = useState<"manage" | "request">("manage");
  const [manageRows, setManageRows] =
    useState<ManageStockRow[]>(INITIAL_MANAGE_STOCK);
  const [requestRows, setRequestRows] = useState<RequestStockRow[]>(
    INITIAL_REQUEST_STOCK
  );
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [newReqOpen, setNewReqOpen] = useState(false);

  // Manage Stock Modal State (Image 1)
  const [mProductId, setMProductId] = useState("475689");
  const [mProductName, setMProductName] = useState("Blue Performance Tee");
  const [mDescription, setMDescription] = useState("");
  const [mPrice, setMPrice] = useState("$324.4");
  const [mAvailable, setMAvailable] = useState("2");
  const [mOnHand, setMOnHand] = useState("3");
  const [mCommitted, setMCommitted] = useState("5");
  const [mIncoming, setMIncoming] = useState("4");
  const [mHq, setMHq] = useState("4");
  const [mLocationStorage, setMLocationStorage] = useState("3");
  const [mDyWarehouse, setMDyWarehouse] = useState("2");
  const [mImageName, setMImageName] = useState("");

  // Request Stock Modal State (Exact Multi-Block Structure from Image)
  const [reqBlocks, setReqBlocks] = useState<
    {
      manufacturer: string;
      product: string;
      carrier: string;
      sizeGroups: { size1: string; qty1: string; size2: string; qty2: string }[];
    }[]
  >([
    {
      manufacturer: "David James",
      product: "Blue Performance Tee",
      carrier: "",
      sizeGroups: [
        { size1: "XL", qty1: "12", size2: "XS", qty2: "6" },
        { size1: "XL", qty1: "12", size2: "XS", qty2: "6" },
      ],
    },
  ]);

  const [detailManage, setDetailManage] = useState<ManageStockRow | null>(null);
  const [detailRequest, setDetailRequest] = useState<RequestStockRow | null>(
    null
  );

  const filteredManage = manageRows.filter(
    (r) =>
      r.productName.toLowerCase().includes(search.toLowerCase()) ||
      String(r.productId).includes(search) ||
      r.size.toLowerCase().includes(search.toLowerCase())
  );

  const filteredRequest = requestRows.filter(
    (r) =>
      r.requestId.toLowerCase().includes(search.toLowerCase()) ||
      r.manufacturer.toLowerCase().includes(search.toLowerCase()) ||
      r.shippingCarrier.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddManageStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mProductName.trim()) return;
    setManageRows((prev) => [
      {
        productId: Number(mProductId) || prev.length + 1,
        productName: mProductName.trim(),
        size: "XL",
        available: Number(mAvailable) || 0,
        onHand: Number(mOnHand) || 0,
        committed: Number(mCommitted) || 0,
        incoming: Number(mIncoming) || 0,
        hq: Number(mHq) || 0,
        locationStorage: Number(mLocationStorage) || 0,
        dyWarehouse: Number(mDyWarehouse) || 0,
      },
      ...prev,
    ]);
    setNewReqOpen(false);
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const baseNum = 46792 + requestRows.length - INITIAL_REQUEST_STOCK.length;
    const newEntries: RequestStockRow[] = reqBlocks.map((blk, i) => ({
      id: `req-${Date.now()}-${i}`,
      date: "Apr, 01 2026",
      requestId: `#${baseNum + i}`,
      manufacturer: blk.manufacturer || "David James",
      shippingCarrier: blk.carrier || "DPD",
      status: "Pending out",
    }));
    setRequestRows((prev) => [...newEntries, ...prev]);
    setNewReqOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
            Stock
          </h1>
          <p className="text-[12.5px] text-[#7E7E8A] mt-0.5">
            Manage warehouse inventory allocations and manufacturer stock
            requests.
          </p>
        </div>

        <PrimaryPurpleButton
          onClick={() => setNewReqOpen(true)}
          icon={<Plus className="w-3.5 h-3.5" />}
        >
          New Request
        </PrimaryPurpleButton>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <Boxes className="w-4 h-4 text-[#A78BFA]" /> Total On Hand
            </span>
            <ActionArrowButton />
          </div>
          <div className="text-[32px] font-normal text-white mt-4 tabular-nums">
            {manageRows.reduce((acc, r) => acc + r.onHand, 0)}
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <AlertTriangle className="w-4 h-4 text-[#FBBF24]" /> Low
              Available
            </span>
            <ActionArrowButton />
          </div>
          <div className="text-[32px] font-normal text-white mt-4 tabular-nums">
            {manageRows.filter((r) => r.available <= 5).length}
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <Truck className="w-4 h-4 text-[#97D44B]" /> Stock Requests
            </span>
            <ActionArrowButton />
          </div>
          <div className="text-[32px] font-normal text-white mt-4 tabular-nums">
            {requestRows.length}
          </div>
        </TorCard>
      </div>

      {/* Tabs + Search + Table */}
      <TorCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          {/* Segmented 2-Tab Bar */}
          <div className="flex items-center bg-[#141418] border border-[#22222B] rounded-[11px] p-1 gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("manage")}
              className={`px-3.5 py-1.5 rounded-[8px] text-[12.5px] font-medium transition-colors cursor-pointer ${
                activeTab === "manage"
                  ? "bg-white text-[#09090B]"
                  : "text-[#9494A0] hover:text-white"
              }`}
            >
              Manage Stock
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("request")}
              className={`px-3.5 py-1.5 rounded-[8px] text-[12.5px] font-medium transition-colors cursor-pointer ${
                activeTab === "request"
                  ? "bg-white text-[#09090B]"
                  : "text-[#9494A0] hover:text-white"
              }`}
            >
              Request Stock
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#7E7E8A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="w-full pl-9 pr-3 py-2 rounded-[10px] bg-[#141418] border border-[#22222B] text-[12.5px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6]"
            />
          </div>
        </div>

        {/* Tab 1: Manage Stock Table */}
        {activeTab === "manage" ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1E1E25] text-[11px] uppercase tracking-wider text-[#71717A] whitespace-nowrap">
                  <th className="py-3 px-2.5 font-medium">Product ID</th>
                  <th className="py-3 px-2.5 font-medium">Product Name</th>
                  <th className="py-3 px-2.5 font-medium">Size</th>
                  <th className="py-3 px-2.5 font-medium">Available</th>
                  <th className="py-3 px-2.5 font-medium">On Hand</th>
                  <th className="py-3 px-2.5 font-medium">Committed</th>
                  <th className="py-3 px-2.5 font-medium">Incoming</th>
                  <th className="py-3 px-2.5 font-medium">HQ</th>
                  <th className="py-3 px-2.5 font-medium">Location Storage</th>
                  <th className="py-3 px-2.5 font-medium">Dy Warehouse</th>
                  <th className="py-3 px-2.5 font-medium text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#18181F] text-[13px] whitespace-nowrap">
                {filteredManage.map((row) => (
                  <tr key={row.productId} className="hover:bg-[#141418]">
                    <td className="py-3.5 px-2.5 font-mono text-[12px] text-[#A1A1AA]">
                      {row.productId}
                    </td>
                    <td className="py-3.5 px-2.5 text-white font-medium">
                      {row.productName}
                    </td>
                    <td className="py-3.5 px-2.5 text-[#D4D4DC]">{row.size}</td>
                    <td className="py-3.5 px-2.5 text-[#97D44B] tabular-nums">
                      {row.available}
                    </td>
                    <td className="py-3.5 px-2.5 text-white tabular-nums">
                      {row.onHand}
                    </td>
                    <td className="py-3.5 px-2.5 text-[#B4B4BE] tabular-nums">
                      {row.committed}
                    </td>
                    <td className="py-3.5 px-2.5 text-[#A78BFA] tabular-nums">
                      {row.incoming}
                    </td>
                    <td className="py-3.5 px-2.5 text-[#B4B4BE] tabular-nums">
                      {row.hq}
                    </td>
                    <td className="py-3.5 px-2.5 text-[#B4B4BE] tabular-nums">
                      {row.locationStorage}
                    </td>
                    <td className="py-3.5 px-2.5 text-white tabular-nums">
                      {row.dyWarehouse}
                    </td>
                    <td className="py-3.5 px-2.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href="/manage-stock-view"
                          className="px-3 py-1.5 rounded-[9px] text-[11.5px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] to-[#9F6BF8] border border-[#C6A4FF]/35 hover:brightness-110 inline-block"
                        >
                          View Detail
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDetailManage(row)}
                          aria-label={`Edit ${row.productName}`}
                          className="w-8 h-8 rounded-[9px] bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[#FBBF24] hover:bg-[#F59E0B]/25 flex items-center justify-center cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setManageRows((prev) =>
                              prev.filter((r) => r.productId !== row.productId)
                            )
                          }
                          aria-label={`Delete ${row.productName}`}
                          className="w-8 h-8 rounded-[9px] bg-[#D54020]/15 border border-[#D54020]/30 text-[#F46D4E] hover:bg-[#D54020]/25 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Tab 2: Request Stock Table */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1E1E25] text-[11px] uppercase tracking-wider text-[#71717A] whitespace-nowrap">
                  <th className="py-3 px-3 w-10">
                    <input
                      type="checkbox"
                      aria-label="Select all requests"
                      className="rounded border-[#2E2E3A] bg-[#141418] accent-[#8B5CF6]"
                    />
                  </th>
                  <th className="py-3 px-3 font-medium">Date</th>
                  <th className="py-3 px-3 font-medium">Request ID</th>
                  <th className="py-3 px-3 font-medium">Manufacturer</th>
                  <th className="py-3 px-3 font-medium">Shipping Carrier</th>
                  <th className="py-3 px-3 font-medium">Status</th>
                  <th className="py-3 px-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#18181F] text-[13px] whitespace-nowrap">
                {filteredRequest.map((row) => (
                  <tr key={row.id} className="hover:bg-[#141418]">
                    <td className="py-3.5 px-3">
                      <input
                        type="checkbox"
                        aria-label={`Select ${row.requestId}`}
                        className="rounded border-[#2E2E3A] bg-[#141418] accent-[#8B5CF6]"
                      />
                    </td>
                    <td className="py-3.5 px-3 text-[#9A9AA6]">{row.date}</td>
                    <td className="py-3.5 px-3 font-mono text-[12.5px] text-white">
                      {row.requestId}
                    </td>
                    <td className="py-3.5 px-3 text-white font-medium">
                      {row.manufacturer}
                    </td>
                    <td className="py-3.5 px-3 text-[#B4B4BE]">
                      {row.shippingCarrier}
                    </td>
                    <td className="py-3.5 px-3">
                      <StatusPill
                        status={row.status}
                        tone={
                          row.status === "Pending out" ? "amber" : "purple"
                        }
                      />
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href="/request-stock-view"
                          className="px-3 py-1.5 rounded-[9px] text-[11.5px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] to-[#9F6BF8] border border-[#C6A4FF]/35 hover:brightness-110 inline-block"
                        >
                          View Detail
                        </Link>
                        <Link
                          href="/request-stock-view"
                          aria-label={`Inspect ${row.requestId}`}
                          className="w-8 h-8 rounded-[9px] bg-[#16161C] border border-[#252530] text-[#D4D4DC] hover:text-white hover:border-[#8B5CF6] flex items-center justify-center"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDetailRequest(row)}
                          aria-label={`Edit ${row.requestId}`}
                          className="w-8 h-8 rounded-[9px] bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[#FBBF24] hover:bg-[#F59E0B]/25 flex items-center justify-center cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setRequestRows((prev) =>
                              prev.filter((r) => r.id !== row.id)
                            )
                          }
                          aria-label={`Delete ${row.requestId}`}
                          className="w-8 h-8 rounded-[9px] bg-[#D54020]/15 border border-[#D54020]/30 text-[#F46D4E] hover:bg-[#D54020]/25 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-4 pt-3 border-t border-[#18181F] flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1.5 rounded-[8px] bg-[#141418] border border-[#22222B] text-[12px] text-[#9A9AA6] hover:text-white cursor-pointer"
          >
            Previous
          </button>
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`w-8 h-8 rounded-[8px] text-[12px] font-medium cursor-pointer ${
                page === n
                  ? "bg-white text-[#09090B]"
                  : "bg-[#141418] border border-[#22222B] text-[#9A9AA6] hover:text-white"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(3, p + 1))}
            className="px-3 py-1.5 rounded-[8px] bg-[#141418] border border-[#22222B] text-[12px] text-[#9A9AA6] hover:text-white cursor-pointer"
          >
            Next
          </button>
        </div>
      </TorCard>

      {/* New Request Modal — Tab-Aware (Image 1 for Manage Stock, Image 2 for Request Stock) */}
      <TorModal
        open={newReqOpen}
        onClose={() => setNewReqOpen(false)}
        title="New Request"
        subtitle={
          activeTab === "manage"
            ? "Add product stock & warehouse quantities."
            : "Request replenishment stock from manufacturer."
        }
      >
        {activeTab === "manage" ? (
          <form onSubmit={handleAddManageStock} className="space-y-3">
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Product ID
              </label>
              <input
                type="text"
                value={mProductId}
                onChange={(e) => setMProductId(e.target.value)}
                className={torInputClass}
              />
            </div>

            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Product Name
              </label>
              <input
                type="text"
                required
                value={mProductName}
                onChange={(e) => setMProductName(e.target.value)}
                className={torInputClass}
              />
            </div>

            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={mDescription}
                onChange={(e) => setMDescription(e.target.value)}
                placeholder="Description"
                className={`${torInputClass} resize-y`}
              />
            </div>

            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Price
              </label>
              <input
                type="text"
                value={mPrice}
                onChange={(e) => setMPrice(e.target.value)}
                className={torInputClass}
              />
            </div>

            <div className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029] grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-[#8A8A96] mb-1">
                  Available
                </label>
                <input
                  type="number"
                  value={mAvailable}
                  onChange={(e) => setMAvailable(e.target.value)}
                  className={torInputClass}
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#8A8A96] mb-1">
                  On Hand
                </label>
                <input
                  type="number"
                  value={mOnHand}
                  onChange={(e) => setMOnHand(e.target.value)}
                  className={torInputClass}
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#8A8A96] mb-1">
                  Committed
                </label>
                <input
                  type="number"
                  value={mCommitted}
                  onChange={(e) => setMCommitted(e.target.value)}
                  className={torInputClass}
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#8A8A96] mb-1">
                  Incoming
                </label>
                <input
                  type="number"
                  value={mIncoming}
                  onChange={(e) => setMIncoming(e.target.value)}
                  className={torInputClass}
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#8A8A96] mb-1">
                  HQ
                </label>
                <input
                  type="number"
                  value={mHq}
                  onChange={(e) => setMHq(e.target.value)}
                  className={torInputClass}
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#8A8A96] mb-1">
                  Location Storage
                </label>
                <input
                  type="number"
                  value={mLocationStorage}
                  onChange={(e) => setMLocationStorage(e.target.value)}
                  className={torInputClass}
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#8A8A96] mb-1">
                  Dy Warehouse
                </label>
                <input
                  type="number"
                  value={mDyWarehouse}
                  onChange={(e) => setMDyWarehouse(e.target.value)}
                  className={torInputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Upload Image
              </label>
              <label className="flex flex-col items-center justify-center gap-1.5 py-5 px-4 rounded-[11px] border border-dashed border-[#2E2E3A] bg-[#141419] hover:border-[#8B5CF6] cursor-pointer">
                <UploadCloud className="w-5 h-5 text-[#A78BFA]" />
                <span className="text-[12px] text-[#9A9AA6]">
                  {mImageName || "Upload Here"}
                </span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setMImageName(f.name);
                  }}
                />
              </label>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNewReqOpen(false)}
                className="px-3.5 py-2 rounded-[10px] bg-[#16161C] border border-[#252530] text-[12px] text-[#B4B4BE] hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-[10px] text-[12px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] via-[#8F5CF5] to-[#A97CF8] cursor-pointer"
              >
                Add
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleCreateRequest} className="space-y-4">
            {reqBlocks.map((block, bIdx) => (
              <div
                key={bIdx}
                className="space-y-3 pb-4 border-b border-[#1E1E25] last:border-b-0 last:pb-0"
              >
                <div>
                  <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                    Select Manufacturer
                  </label>
                  <select
                    value={block.manufacturer}
                    onChange={(e) =>
                      setReqBlocks((prev) =>
                        prev.map((b, i) =>
                          i === bIdx
                            ? { ...b, manufacturer: e.target.value }
                            : b
                        )
                      )
                    }
                    className={torInputClass}
                  >
                    <option value="David James">David James</option>
                    <option value="Maira Qureshi">Maira Qureshi</option>
                    <option value="Hira Nawaz">Hira Nawaz</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                    Product
                  </label>
                  <select
                    value={block.product}
                    onChange={(e) =>
                      setReqBlocks((prev) =>
                        prev.map((b, i) =>
                          i === bIdx ? { ...b, product: e.target.value } : b
                        )
                      )
                    }
                    className={torInputClass}
                  >
                    <option value="Blue Performance Tee">
                      Blue Performance Tee
                    </option>
                    <option value="Abercarn United Training Pack">
                      Abercarn United Training Pack
                    </option>
                    <option value="Albion Rovers Match Kit">
                      Albion Rovers Match Kit
                    </option>
                  </select>
                </div>

                {/* Size & Quantity Groups */}
                <div className="space-y-3">
                  {block.sizeGroups.map((grp, gIdx) => (
                    <div key={gIdx} className="space-y-2">
                      <div className="grid grid-cols-2 gap-3 items-center">
                        <span className="text-[11.5px] text-[#8A8A96]">
                          Size
                        </span>
                        <div className="flex items-center justify-between">
                          <span className="text-[11.5px] text-[#8A8A96]">
                            Quantity
                          </span>
                          {gIdx === 0 ? (
                            <button
                              type="button"
                              onClick={() =>
                                setReqBlocks((prev) =>
                                  prev.map((b, i) =>
                                    i === bIdx
                                      ? {
                                          ...b,
                                          sizeGroups: [
                                            ...b.sizeGroups,
                                            {
                                              size1: "XL",
                                              qty1: "12",
                                              size2: "XS",
                                              qty2: "6",
                                            },
                                          ],
                                        }
                                      : b
                                  )
                                )
                              }
                              aria-label="Add size group"
                              className="w-6 h-6 rounded-[7px] bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[#A78BFA] flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setReqBlocks((prev) =>
                                  prev.map((b, i) =>
                                    i === bIdx
                                      ? {
                                          ...b,
                                          sizeGroups: b.sizeGroups.filter(
                                            (_, gi) => gi !== gIdx
                                          ),
                                        }
                                      : b
                                  )
                                )
                              }
                              aria-label="Remove size group"
                              className="text-[#F46D4E] hover:text-white cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={grp.size1}
                          onChange={(e) =>
                            setReqBlocks((prev) =>
                              prev.map((b, i) =>
                                i === bIdx
                                  ? {
                                      ...b,
                                      sizeGroups: b.sizeGroups.map((g, gi) =>
                                        gi === gIdx
                                          ? { ...g, size1: e.target.value }
                                          : g
                                      ),
                                    }
                                  : b
                              )
                            )
                          }
                          className={torInputClass}
                        />
                        <input
                          type="number"
                          value={grp.qty1}
                          onChange={(e) =>
                            setReqBlocks((prev) =>
                              prev.map((b, i) =>
                                i === bIdx
                                  ? {
                                      ...b,
                                      sizeGroups: b.sizeGroups.map((g, gi) =>
                                        gi === gIdx
                                          ? { ...g, qty1: e.target.value }
                                          : g
                                      ),
                                    }
                                  : b
                              )
                            )
                          }
                          className={torInputClass}
                        />
                        <input
                          type="text"
                          value={grp.size2}
                          onChange={(e) =>
                            setReqBlocks((prev) =>
                              prev.map((b, i) =>
                                i === bIdx
                                  ? {
                                      ...b,
                                      sizeGroups: b.sizeGroups.map((g, gi) =>
                                        gi === gIdx
                                          ? { ...g, size2: e.target.value }
                                          : g
                                      ),
                                    }
                                  : b
                              )
                            )
                          }
                          className={torInputClass}
                        />
                        <input
                          type="number"
                          value={grp.qty2}
                          onChange={(e) =>
                            setReqBlocks((prev) =>
                              prev.map((b, i) =>
                                i === bIdx
                                  ? {
                                      ...b,
                                      sizeGroups: b.sizeGroups.map((g, gi) =>
                                        gi === gIdx
                                          ? { ...g, qty2: e.target.value }
                                          : g
                                      ),
                                    }
                                  : b
                              )
                            )
                          }
                          className={torInputClass}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                    Shipping Carrier
                  </label>
                  <select
                    value={block.carrier}
                    onChange={(e) =>
                      setReqBlocks((prev) =>
                        prev.map((b, i) =>
                          i === bIdx ? { ...b, carrier: e.target.value } : b
                        )
                      )
                    }
                    className={torInputClass}
                  >
                    <option value="">Select</option>
                    <option value="DPD">DPD</option>
                    <option value="DHL">DHL</option>
                    <option value="FedEx">FedEx</option>
                  </select>
                </div>

                {bIdx > 0 && (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setReqBlocks((prev) =>
                          prev.filter((_, i) => i !== bIdx)
                        )
                      }
                      className="px-3.5 py-1.5 rounded-[9px] bg-[#D54020]/20 border border-[#D54020]/40 text-[12px] font-medium text-[#F46D4E] hover:bg-[#D54020]/30 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            ))}

            <div>
              <button
                type="button"
                onClick={() =>
                  setReqBlocks((prev) => [
                    ...prev,
                    {
                      manufacturer: "David James",
                      product: "Blue Performance Tee",
                      carrier: "",
                      sizeGroups: [
                        { size1: "XL", qty1: "12", size2: "XS", qty2: "6" },
                      ],
                    },
                  ])
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#17171E] border border-[#282834] text-[12px] font-medium text-white hover:border-[#8B5CF6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#A78BFA]" />
                Add more
              </button>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNewReqOpen(false)}
                className="px-3.5 py-2 rounded-[10px] bg-[#16161C] border border-[#252530] text-[12px] text-[#B4B4BE] hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-[10px] text-[12px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] via-[#8F5CF5] to-[#A97CF8] cursor-pointer"
              >
                Add
              </button>
            </div>
          </form>
        )}
      </TorModal>

      {/* Manage Stock Detail Modal */}
      <TorModal
        open={Boolean(detailManage)}
        onClose={() => setDetailManage(null)}
        title={detailManage ? detailManage.productName : ""}
        subtitle={
          detailManage
            ? `Product ID: ${detailManage.productId} • Size: ${detailManage.size}`
            : ""
        }
      >
        {detailManage && (
          <div className="grid grid-cols-2 gap-2.5 text-[12.5px]">
            {[
              ["Available", detailManage.available],
              ["On Hand", detailManage.onHand],
              ["Committed", detailManage.committed],
              ["Incoming", detailManage.incoming],
              ["HQ", detailManage.hq],
              ["Location Storage", detailManage.locationStorage],
              ["Dy Warehouse", detailManage.dyWarehouse],
            ].map(([label, val]) => (
              <div
                key={label}
                className="p-3 rounded-[10px] bg-[#141419] border border-[#202029] flex justify-between"
              >
                <span className="text-[#8A8A96]">{label}</span>
                <span className="text-white font-medium tabular-nums">
                  {val}
                </span>
              </div>
            ))}
          </div>
        )}
      </TorModal>

      {/* Request Stock Detail Modal */}
      <TorModal
        open={Boolean(detailRequest)}
        onClose={() => setDetailRequest(null)}
        title={detailRequest ? `Request ${detailRequest.requestId}` : ""}
        subtitle={detailRequest?.date}
      >
        {detailRequest && (
          <div className="space-y-2.5 text-[13px]">
            <div className="flex justify-between py-2 border-b border-[#1E1E25]">
              <span className="text-[#8A8A96]">Manufacturer</span>
              <span className="text-white font-medium">
                {detailRequest.manufacturer}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#1E1E25]">
              <span className="text-[#8A8A96]">Shipping Carrier</span>
              <span className="text-white">
                {detailRequest.shippingCarrier}
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#8A8A96]">Status</span>
              <StatusPill
                status={detailRequest.status}
                tone={
                  detailRequest.status === "Pending out" ? "amber" : "purple"
                }
              />
            </div>
          </div>
        )}
      </TorModal>
    </div>
  );
}
