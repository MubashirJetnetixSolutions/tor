"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  Trash2,
  Eye,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Building2,
} from "lucide-react";
import { TorCard, StatusPill } from "@/components/TorUI";

export interface RoleOrderRow {
  id: string;
  date: string;
  name: string;
  assignedTo?: string;
  status: "Pending" | "Completed" | "Processing";
}

interface StaffRoleViewProps {
  title: "Designer View" | "Manufacture View";
  variant: "designer" | "manufacturer";
  profile: {
    name: string;
    email: string;
    phone: string;
    address: string;
    location?: string;
    type?: string;
  };
  initialRows: RoleOrderRow[];
}

export function StaffRoleView({
  title,
  variant,
  profile,
  initialRows,
}: StaffRoleViewProps) {
  const [rows, setRows] = useState<RoleOrderRow[]>(initialRows);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = rows.filter(
    (r) =>
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      (r.assignedTo?.toLowerCase().includes(search.toLowerCase()) ?? false)
  );

  const handleDelete = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/staff-account"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12px] text-[#C8C8D2] hover:text-white hover:border-[#3A3A48] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Staff</span>
          </Link>
          <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
            {title}
          </h1>
        </div>
        <StatusPill
          status={variant === "designer" ? "Designer" : "Manufacturer"}
          tone="purple"
        />
      </div>

      {/* Profile Details Card (Clean Text-Wise Layout) */}
      <TorCard className="p-5 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex items-start gap-3 p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <span className="w-8 h-8 rounded-[9px] bg-[#1A1A22] border border-[#282834] flex items-center justify-center text-[#A78BFA] shrink-0">
              <User className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Name
              </div>
              <div className="text-[14px] font-medium text-white mt-0.5">
                {profile.name}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <span className="w-8 h-8 rounded-[9px] bg-[#1A1A22] border border-[#282834] flex items-center justify-center text-[#A78BFA] shrink-0">
              <Mail className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Email Address
              </div>
              <div className="text-[14px] font-medium text-white mt-0.5 truncate">
                {profile.email}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <span className="w-8 h-8 rounded-[9px] bg-[#1A1A22] border border-[#282834] flex items-center justify-center text-[#A78BFA] shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Phone Number
              </div>
              <div className="text-[14px] font-medium text-white mt-0.5 tabular-nums">
                {profile.phone}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
            <span className="w-8 h-8 rounded-[9px] bg-[#1A1A22] border border-[#282834] flex items-center justify-center text-[#A78BFA] shrink-0">
              <MapPin className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Address
              </div>
              <div className="text-[14px] font-medium text-white mt-0.5">
                {profile.address}
              </div>
            </div>
          </div>

          {variant === "manufacturer" && (
            <>
              <div className="flex items-start gap-3 p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
                <span className="w-8 h-8 rounded-[9px] bg-[#1A1A22] border border-[#282834] flex items-center justify-center text-[#97D44B] shrink-0">
                  <Globe className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                    Location
                  </div>
                  <div className="text-[14px] font-medium text-white mt-0.5">
                    {profile.location}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-[12px] bg-[#141419] border border-[#202029]">
                <span className="w-8 h-8 rounded-[9px] bg-[#1A1A22] border border-[#282834] flex items-center justify-center text-[#97D44B] shrink-0">
                  <Building2 className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                    Type
                  </div>
                  <div className="text-[14px] font-medium text-white mt-0.5">
                    {profile.type}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </TorCard>

      {/* Search Row */}
      <div className="flex justify-end">
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-[#7E7E8A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full pl-9 pr-3 py-2 rounded-[11px] bg-[#101013] border border-[#22222B] text-[12.5px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>
      </div>

      {/* Table Card */}
      <TorCard className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E1E25] text-[11px] uppercase tracking-wider text-[#71717A]">
                <th className="py-3 px-3 w-10">
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    className="rounded border-[#2E2E3A] bg-[#141418] accent-[#8B5CF6]"
                  />
                </th>
                <th className="py-3 px-3 font-medium">Date</th>
                <th className="py-3 px-3 font-medium">ID</th>
                <th className="py-3 px-3 font-medium">Name</th>
                {variant === "designer" && (
                  <th className="py-3 px-3 font-medium">Assigned to</th>
                )}
                <th className="py-3 px-3 font-medium">Status</th>
                <th className="py-3 px-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18181F] text-[13px]">
              {filtered.map((row) => (
                <tr key={row.id} className="hover:bg-[#141418]">
                  <td className="py-3.5 px-3">
                    <input
                      type="checkbox"
                      aria-label={`Select ${row.id}`}
                      className="rounded border-[#2E2E3A] bg-[#141418] accent-[#8B5CF6]"
                    />
                  </td>
                  <td className="py-3.5 px-3 text-[#9A9AA6]">{row.date}</td>
                  <td className="py-3.5 px-3 font-mono text-[12.5px] text-white">
                    {row.id}
                  </td>
                  <td className="py-3.5 px-3 text-white font-medium">
                    {row.name}
                  </td>
                  {variant === "designer" && (
                    <td className="py-3.5 px-3 text-[#B4B4BE]">
                      {row.assignedTo}
                    </td>
                  )}
                  <td className="py-3.5 px-3">
                    <StatusPill
                      status={row.status}
                      tone={
                        row.status === "Completed"
                          ? "green"
                          : row.status === "Processing"
                          ? "purple"
                          : "amber"
                      }
                    />
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href="/order-view"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-[12px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] to-[#9F6BF8] border border-[#C6A4FF]/35 hover:brightness-110"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Detail
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(row.id)}
                        aria-label={`Delete ${row.id}`}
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
    </div>
  );
}
