"use client";

import React, { useState } from "react";
import { Users, Crown, Repeat, Search, Plus } from "lucide-react";
import {
  TorCard,
  PrimaryPurpleButton,
  StatusPill,
  TrendPill,
  ActionArrowButton,
  TorModal,
  torInputClass,
} from "@/components/TorUI";

const CUSTOMERS = [
  {
    id: "CUS-2041",
    name: "Amina Tariq",
    email: "amina.t@example.com",
    city: "Lahore",
    orders: 14,
    ltv: "$3,420.00",
    segment: "VIP",
  },
  {
    id: "CUS-2040",
    name: "Hassan Raza",
    email: "hassan.r@example.com",
    city: "Karachi",
    orders: 9,
    ltv: "$1,890.50",
    segment: "Repeat",
  },
  {
    id: "CUS-2039",
    name: "Zainab Malik",
    email: "zainab.m@example.com",
    city: "Islamabad",
    orders: 2,
    ltv: "$310.00",
    segment: "New",
  },
  {
    id: "CUS-2038",
    name: "Ayesha Siddiqui",
    email: "ayesha.s@example.com",
    city: "Lahore",
    orders: 11,
    ltv: "$2,640.00",
    segment: "VIP",
  },
  {
    id: "CUS-2037",
    name: "Bilal Ahmed",
    email: "bilal.a@example.com",
    city: "Faisalabad",
    orders: 5,
    ltv: "$745.00",
    segment: "Repeat",
  },
];

export default function CustomerPage() {
  const [customers, setCustomers] = useState(CUSTOMERS);
  const [query, setQuery] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Lahore");
  const [segment, setSegment] = useState("New");

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCustomers((prev) => [
      {
        id: `CUS-${2042 + prev.length - CUSTOMERS.length}`,
        name: name.trim(),
        email: email.trim() || "buyer@tor.io",
        city: city.trim() || "Lahore",
        orders: 1,
        ltv: "$149.00",
        segment,
      },
      ...prev,
    ]);
    setName("");
    setEmail("");
    setAddOpen(false);
  };

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.city.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
            Customer
          </h1>
          <p className="text-[12.5px] text-[#7E7E8A] mt-0.5">
            Lifetime value cohorts, retention segments, and regional buyers.
          </p>
        </div>
        <PrimaryPurpleButton
          onClick={() => setAddOpen(true)}
          icon={<Plus className="w-3.5 h-3.5" />}
        >
          Add Customer
        </PrimaryPurpleButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <Users className="w-4 h-4 text-[#A78BFA]" /> Total Customers
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              18.4k
            </span>
            <TrendPill value="+9%" positive />
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <Crown className="w-4 h-4 text-[#97D44B]" /> VIP Buyers
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              1,240
            </span>
            <TrendPill value="+14%" positive />
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <Repeat className="w-4 h-4 text-[#8571EC]" /> Repeat Rate
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              64.2%
            </span>
            <TrendPill value="+5%" positive />
          </div>
        </TorCard>
      </div>

      <TorCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-[14.5px] font-medium text-[#E4E4EC]">
            Customer Directory
          </h2>
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#7E7E8A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, city, email..."
              className="w-full pl-9 pr-3 py-2 rounded-[10px] bg-[#141418] border border-[#22222B] text-[12.5px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E1E25] text-[11px] uppercase tracking-wider text-[#71717A]">
                <th className="py-3 px-3 font-medium">ID</th>
                <th className="py-3 px-3 font-medium">Customer</th>
                <th className="py-3 px-3 font-medium">City</th>
                <th className="py-3 px-3 font-medium">Orders</th>
                <th className="py-3 px-3 font-medium">Lifetime Value</th>
                <th className="py-3 px-3 font-medium">Segment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18181F] text-[13px]">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-[#141418]">
                  <td className="py-3.5 px-3 font-mono text-[12px] text-[#A1A1AA]">
                    {c.id}
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="text-white font-medium">{c.name}</div>
                    <div className="text-[11px] text-[#7E7E8A]">{c.email}</div>
                  </td>
                  <td className="py-3.5 px-3 text-[#B4B4BE]">{c.city}</td>
                  <td className="py-3.5 px-3 text-[#B4B4BE] tabular-nums">
                    {c.orders}
                  </td>
                  <td className="py-3.5 px-3 font-medium text-white tabular-nums">
                    {c.ltv}
                  </td>
                  <td className="py-3.5 px-3">
                    <StatusPill
                      status={c.segment}
                      tone={
                        c.segment === "VIP"
                          ? "purple"
                          : c.segment === "Repeat"
                          ? "green"
                          : "neutral"
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TorCard>

      <TorModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Customer"
        subtitle="Register a new buyer profile in the Tor directory."
      >
        <form onSubmit={handleAddCustomer} className="space-y-3">
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Daniyal Akhtar"
              className={torInputClass}
            />
          </div>
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="daniyal@example.com"
              className={torInputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={torInputClass}
              />
            </div>
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Segment
              </label>
              <select
                value={segment}
                onChange={(e) => setSegment(e.target.value)}
                className={torInputClass}
              >
                <option value="New">New</option>
                <option value="Repeat">Repeat</option>
                <option value="VIP">VIP</option>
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
              Save Customer
            </button>
          </div>
        </form>
      </TorModal>
    </div>
  );
}
