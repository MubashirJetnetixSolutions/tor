"use client";

import React, { useState } from "react";
import {
  ArrowLeftRight,
  Wallet,
  RotateCcw,
  Download,
  Search,
  Calendar,
  Trash2,
} from "lucide-react";
import {
  TorCard,
  TrendPill,
  ActionArrowButton,
  PrimaryPurpleButton,
  StatusPill,
} from "@/components/TorUI";

interface TransactionRow {
  id: string;
  amount: string;
  status: "Succeeded" | "Pending" | "Refunded";
  creationDate: string;
}

const INITIAL_TRANSACTIONS: TransactionRow[] = [
  {
    id: "pi_3RE9J0R3Up48iyPK1SnleFQf",
    amount: "£23.14 GBP",
    status: "Succeeded",
    creationDate: "15th April 2025",
  },
  {
    id: "pi_3RE9K4R3Up48iyPK9LmnoABc",
    amount: "£64.00 GBP",
    status: "Succeeded",
    creationDate: "14th April 2025",
  },
  {
    id: "pi_3RE8M1R3Up48iyPK4XyzaPQr",
    amount: "£128.50 GBP",
    status: "Pending",
    creationDate: "13th April 2025",
  },
  {
    id: "pi_3RE7Z9R3Up48iyPK7UvwaDEf",
    amount: "£49.99 GBP",
    status: "Refunded",
    creationDate: "11th April 2025",
  },
  {
    id: "pi_3RE6B2R3Up48iyPK2GhijLMn",
    amount: "£210.00 GBP",
    status: "Succeeded",
    creationDate: "10th April 2025",
  },
];

export default function TransactionPage() {
  const [transactions, setTransactions] =
    useState<TransactionRow[]>(INITIAL_TRANSACTIONS);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState("All Dates");
  const [page, setPage] = useState(1);

  const rows = transactions.filter((t) => {
    const matchStatus = filter === "All" || t.status === filter;
    const matchSearch =
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.amount.toLowerCase().includes(search.toLowerCase()) ||
      t.creationDate.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleDelete = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
            Transaction
          </h1>
          <p className="text-[12.5px] text-[#7E7E8A] mt-0.5">
            Payment settlements, Stripe intent logs, and refund records.
          </p>
        </div>
        <PrimaryPurpleButton icon={<Download className="w-3.5 h-3.5" />}>
          Export Ledger
        </PrimaryPurpleButton>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <Wallet className="w-4 h-4 text-[#97D44B]" /> Net Settled
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              £84.2k
            </span>
            <TrendPill value="+12%" positive />
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <ArrowLeftRight className="w-4 h-4 text-[#A78BFA]" /> Pending
              Intents
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              £6.8k
            </span>
            <TrendPill value="+4%" positive />
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <RotateCcw className="w-4 h-4 text-[#D54020]" /> Refunds
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              £1.1k
            </span>
            <TrendPill value="-4%" positive={false} />
          </div>
        </TorCard>
      </div>

      {/* Transaction Table Card */}
      <TorCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-1 bg-[#141418] border border-[#22222B] rounded-[11px] p-1">
            {["All", "Succeeded", "Pending", "Refunded"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-[8px] text-[12px] font-medium cursor-pointer ${
                  filter === s
                    ? "bg-white text-[#09090B]"
                    : "text-[#9494A0] hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-[#7E7E8A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                aria-label="Select date range"
                className="pl-9 pr-3 py-2 rounded-[10px] bg-[#141418] border border-[#22222B] text-[12.5px] text-[#D4D4DC] focus:outline-none focus:border-[#8B5CF6]"
              >
                <option value="All Dates">Select date range</option>
                <option value="Last 7 Days">Last 7 Days</option>
                <option value="April 2025">April 2025</option>
              </select>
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
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E1E25] text-[11px] uppercase tracking-wider text-[#71717A]">
                <th className="py-3 px-3 font-medium">Amount</th>
                <th className="py-3 px-3 font-medium">Status</th>
                <th className="py-3 px-3 font-medium">Transaction ID</th>
                <th className="py-3 px-3 font-medium">Creation Date</th>
                <th className="py-3 px-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18181F] text-[13px]">
              {rows.map((t) => (
                <tr key={t.id} className="hover:bg-[#141418]">
                  <td className="py-3.5 px-3 font-medium text-white tabular-nums">
                    {t.amount}
                  </td>
                  <td className="py-3.5 px-3">
                    <StatusPill
                      status={t.status}
                      tone={
                        t.status === "Succeeded"
                          ? "green"
                          : t.status === "Pending"
                          ? "amber"
                          : "coral"
                      }
                    />
                  </td>
                  <td className="py-3.5 px-3 font-mono text-[12px] text-[#A1A1AA]">
                    {t.id}
                  </td>
                  <td className="py-3.5 px-3 text-[#9A9AA6]">
                    {t.creationDate}
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(t.id)}
                      aria-label={`Delete ${t.id}`}
                      className="w-8 h-8 rounded-[9px] bg-[#D54020]/15 border border-[#D54020]/30 text-[#F46D4E] hover:bg-[#D54020]/25 inline-flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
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
