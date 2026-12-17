"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, Eye, Pencil, Trash2, Shirt } from "lucide-react";
import {
  TorCard,
  PrimaryPurpleButton,
  StatusPill,
  TorModal,
  torInputClass,
} from "@/components/TorUI";

type ProductStatus = "Active" | "Inactive" | "Draft";

interface ProductItem {
  id: number;
  name: string;
  category: string;
  status: ProductStatus;
}

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 1,
    name: "Abercarn United Training Pack",
    category: "Training",
    status: "Active",
  },
  {
    id: 2,
    name: "Albion Rovers FC Match Kit",
    category: "Matchday",
    status: "Active",
  },
  {
    id: 3,
    name: "Manchester United Warmup Jersey",
    category: "Training",
    status: "Active",
  },
  {
    id: 4,
    name: "Celtic FC Away Strip",
    category: "Matchday",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Tor Pro Goalkeeper Pack",
    category: "Goalkeeper",
    status: "Active",
  },
  {
    id: 6,
    name: "Tor Elite Tracksuit Bundle",
    category: "Outerwear",
    status: "Draft",
  },
];

export default function ProductPage() {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [viewItem, setViewItem] = useState<ProductItem | null>(null);
  const [editItem, setEditItem] = useState<ProductItem | null>(null);

  const [prodName, setProdName] = useState("");
  const [prodCat, setProdCat] = useState("Training");
  const [prodStatus, setProdStatus] = useState<ProductStatus>("Active");

  const [editName, setEditName] = useState("");
  const [editCat, setEditCat] = useState("Training");
  const [editStatus, setEditStatus] = useState<ProductStatus>("Active");

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) return;
    const nextId =
      products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    setProducts((prev) => [
      {
        id: nextId,
        name: prodName.trim(),
        category: prodCat,
        status: prodStatus,
      },
      ...prev,
    ]);
    setProdName("");
    setProdCat("Training");
    setProdStatus("Active");
    setAddOpen(false);
  };

  const openEdit = (item: ProductItem) => {
    setEditItem(item);
    setEditName(item.name);
    setEditCat(item.category);
    setEditStatus(item.status);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editItem || !editName.trim()) return;
    setProducts((prev) =>
      prev.map((p) =>
        p.id === editItem.id
          ? {
              ...p,
              name: editName.trim(),
              category: editCat,
              status: editStatus,
            }
          : p
      )
    );
    setEditItem(null);
  };

  const handleDelete = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const items = products.filter((p) => {
    const matchStatus = statusFilter === "All" || p.status === statusFilter;
    const matchQ =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      String(p.id).includes(search);
    return matchStatus && matchQ;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
            Product
          </h1>
          <p className="text-[12.5px] text-[#7E7E8A] mt-0.5">
            Manage Tor club kits, training packs, status, and product actions.
          </p>
        </div>
        <Link
          href="/add-product"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[11px] text-[12.5px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] via-[#8F5CF5] to-[#A97CF8] border border-[#C6A4FF]/40 shadow-[0_0_24px_rgba(139,92,246,0.28)] hover:brightness-110 transition-all"
        >
          <span>Add Product</span>
          <Plus className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Filters */}
      <TorCard className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {["All", "Active", "Inactive", "Draft"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-[9px] text-[12px] font-medium transition-colors cursor-pointer ${
                statusFilter === st
                  ? "bg-white text-[#09090B]"
                  : "bg-[#15151A] text-[#9A9AA6] hover:text-white border border-[#22222B]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#7E7E8A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID or product name..."
            className="w-full pl-9 pr-3 py-2 rounded-[10px] bg-[#141418] border border-[#22222B] text-[12.5px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>
      </TorCard>

      {/* Product Cards Grid (with Image, ID, Product Name, Status, Action) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map((p) => (
          <TorCard
            key={p.id}
            className="p-5 flex flex-col justify-between transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                {/* Product Thumbnail */}
                <div className="w-14 h-14 rounded-[14px] bg-[#16161D] border border-[#262634] flex items-center justify-center relative overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/15 to-transparent" />
                  <Shirt className="w-7 h-7 text-[#A78BFA] relative z-10" />
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#16161C] border border-[#252530] font-mono text-[11px] text-[#A1A1AA]">
                    ID: {p.id}
                  </span>
                  <StatusPill
                    status={p.status}
                    tone={
                      p.status === "Active"
                        ? "green"
                        : p.status === "Inactive"
                        ? "coral"
                        : "neutral"
                    }
                  />
                </div>
              </div>

              <h3 className="mt-4 text-[15.5px] font-medium text-white leading-snug">
                {p.name}
              </h3>
              <p className="text-[11.5px] text-[#7E7E8A] mt-1">{p.category}</p>
            </div>

            {/* Card Footer: Action Buttons (View, Edit, Delete) */}
            <div className="mt-5 pt-4 border-t border-[#1B1B22] flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Action
              </span>
              <div className="flex items-center gap-2">
                <Link
                  href="/product-view"
                  aria-label={`View ${p.name}`}
                  className="w-8 h-8 rounded-[9px] bg-[#16161C] border border-[#252530] text-[#D4D4DC] hover:text-white hover:border-[#8B5CF6] flex items-center justify-center"
                >
                  <Eye className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  aria-label={`Edit ${p.name}`}
                  className="w-8 h-8 rounded-[9px] bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[#FBBF24] hover:bg-[#F59E0B]/25 flex items-center justify-center cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  aria-label={`Delete ${p.name}`}
                  className="w-8 h-8 rounded-[9px] bg-[#D54020]/15 border border-[#D54020]/30 text-[#F46D4E] hover:bg-[#D54020]/25 flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </TorCard>
        ))}
      </div>

      {/* Add Product Modal */}
      <TorModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Product"
        subtitle="Create a new item in the Tor product catalog."
      >
        <form onSubmit={handleAddProduct} className="space-y-3">
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Product Name
            </label>
            <input
              type="text"
              required
              value={prodName}
              onChange={(e) => setProdName(e.target.value)}
              placeholder="e.g. Abercarn United Training Pack"
              className={torInputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Category
              </label>
              <select
                value={prodCat}
                onChange={(e) => setProdCat(e.target.value)}
                className={torInputClass}
              >
                <option value="Training">Training</option>
                <option value="Matchday">Matchday</option>
                <option value="Goalkeeper">Goalkeeper</option>
                <option value="Outerwear">Outerwear</option>
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Status
              </label>
              <select
                value={prodStatus}
                onChange={(e) => setProdStatus(e.target.value as ProductStatus)}
                className={torInputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="px-3.5 py-2 rounded-[10px] bg-[#16161C] border border-[#252530] text-[12px] text-[#B4B4BE] hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-[10px] text-[12px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] via-[#8F5CF5] to-[#A97CF8] cursor-pointer"
            >
              Save Product
            </button>
          </div>
        </form>
      </TorModal>

      {/* View Product Modal */}
      <TorModal
        open={Boolean(viewItem)}
        onClose={() => setViewItem(null)}
        title={viewItem ? `Product #${viewItem.id}` : ""}
        subtitle={viewItem?.category}
      >
        {viewItem && (
          <div className="space-y-3 text-[13px] text-[#A1A1AA]">
            <div className="flex items-center gap-3 p-3 rounded-[12px] bg-[#141419] border border-[#202029]">
              <div className="w-12 h-12 rounded-[11px] bg-[#1A1A22] border border-[#282834] flex items-center justify-center text-[#A78BFA]">
                <Shirt className="w-6 h-6" />
              </div>
              <div>
                <div className="text-white font-medium">{viewItem.name}</div>
                <div className="text-[11px] text-[#7E7E8A]">
                  ID: {viewItem.id} • {viewItem.category}
                </div>
              </div>
            </div>
            <div className="flex justify-between py-2">
              <span>Status</span>
              <StatusPill
                status={viewItem.status}
                tone={
                  viewItem.status === "Active"
                    ? "green"
                    : viewItem.status === "Inactive"
                    ? "coral"
                    : "neutral"
                }
              />
            </div>
            <div className="pt-2 flex justify-end">
              <PrimaryPurpleButton onClick={() => setViewItem(null)}>
                Close
              </PrimaryPurpleButton>
            </div>
          </div>
        )}
      </TorModal>

      {/* Edit Product Modal */}
      <TorModal
        open={Boolean(editItem)}
        onClose={() => setEditItem(null)}
        title={editItem ? `Edit Product #${editItem.id}` : ""}
      >
        <form onSubmit={handleSaveEdit} className="space-y-3">
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Product Name
            </label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className={torInputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Category
              </label>
              <select
                value={editCat}
                onChange={(e) => setEditCat(e.target.value)}
                className={torInputClass}
              >
                <option value="Training">Training</option>
                <option value="Matchday">Matchday</option>
                <option value="Goalkeeper">Goalkeeper</option>
                <option value="Outerwear">Outerwear</option>
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Status
              </label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as ProductStatus)}
                className={torInputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditItem(null)}
              className="px-3.5 py-2 rounded-[10px] bg-[#16161C] border border-[#252530] text-[12px] text-[#B4B4BE] hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-[10px] text-[12px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] via-[#8F5CF5] to-[#A97CF8] cursor-pointer"
            >
              Update
            </button>
          </div>
        </form>
      </TorModal>
    </div>
  );
}
