"use client";

import React, { useState } from "react";
import Link from "next/link";
import { UserCog, ShieldCheck, KeyRound, Plus, Eye, Trash2 } from "lucide-react";
import {
  TorCard,
  PrimaryPurpleButton,
  StatusPill,
  ActionArrowButton,
  TorModal,
  torInputClass,
} from "@/components/TorUI";

interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: "Designer" | "Manufacturer";
  totalOrders: number;
  date: string;
  active: boolean;
}

const INITIAL_STAFF: StaffMember[] = [
  {
    id: "STF-01",
    name: "Hamza Sheikh",
    email: "hamza@tor.io",
    role: "Designer",
    totalOrders: 34,
    date: "Apr 01, 2026",
    active: true,
  },
  {
    id: "STF-02",
    name: "Maira Qureshi",
    email: "maira@tor.io",
    role: "Manufacturer",
    totalOrders: 28,
    date: "Mar 29, 2026",
    active: true,
  },
  {
    id: "STF-03",
    name: "Usman Farooq",
    email: "usman@tor.io",
    role: "Designer",
    totalOrders: 19,
    date: "Mar 24, 2026",
    active: true,
  },
  {
    id: "STF-04",
    name: "Hira Nawaz",
    email: "hira@tor.io",
    role: "Manufacturer",
    totalOrders: 11,
    date: "Mar 18, 2026",
    active: false,
  },
];

export default function StaffAccountPage() {
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<StaffMember["role"]>("Designer");

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const nextId = `STF-0${staff.length + 1}`;
    setStaff((prev) => [
      {
        id: nextId,
        name: name.trim(),
        email: email.trim(),
        role,
        totalOrders: 0,
        date: "Apr 01, 2026",
        active: true,
      },
      ...prev,
    ]);
    setName("");
    setEmail("");
    setRole("Designer");
    setInviteOpen(false);
  };

  const deleteStaff = (id: string) => {
    setStaff((prev) => prev.filter((m) => m.id !== id));
    if (selectedStaff?.id === id) setSelectedStaff(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
            Staff Account
          </h1>
          <p className="text-[12.5px] text-[#7E7E8A] mt-0.5">
            Manage team access, role permissions, and session security for Tor.
          </p>
        </div>
        <PrimaryPurpleButton
          onClick={() => setInviteOpen(true)}
          icon={<Plus className="w-3.5 h-3.5" />}
        >
          Invite Staff
        </PrimaryPurpleButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <UserCog className="w-4 h-4 text-[#A78BFA]" /> Total Members
            </span>
            <ActionArrowButton />
          </div>
          <div className="text-[32px] font-normal text-white mt-4 tabular-nums">
            {staff.length}
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <ShieldCheck className="w-4 h-4 text-[#97D44B]" /> Active Accounts
            </span>
            <ActionArrowButton />
          </div>
          <div className="text-[32px] font-normal text-white mt-4 tabular-nums">
            {staff.filter((s) => s.active).length}
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <KeyRound className="w-4 h-4 text-[#8571EC]" /> 2FA Enforced
            </span>
            <ActionArrowButton />
          </div>
          <div className="text-[32px] font-normal text-white mt-4 tabular-nums">
            100%
          </div>
        </TorCard>
      </div>

      <TorCard className="p-5">
        <h2 className="text-[14.5px] font-medium text-[#E4E4EC] mb-4">
          Team Directory &amp; Access Control
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E1E25] text-[11px] uppercase tracking-wider text-[#71717A]">
                <th className="py-3 px-3 font-medium">ID</th>
                <th className="py-3 px-3 font-medium">Member</th>
                <th className="py-3 px-3 font-medium">Role</th>
                <th className="py-3 px-3 font-medium">Total Orders</th>
                <th className="py-3 px-3 font-medium">Date</th>
                <th className="py-3 px-3 font-medium">Status</th>
                <th className="py-3 px-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18181F] text-[13px]">
              {staff.map((m) => (
                <tr key={m.id} className="hover:bg-[#141418]">
                  <td className="py-3.5 px-3 font-mono text-[12px] text-[#A1A1AA]">
                    {m.id}
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="text-white font-medium">{m.name}</div>
                    <div className="text-[11px] text-[#7E7E8A]">{m.email}</div>
                  </td>
                  <td className="py-3.5 px-3">
                    <StatusPill
                      status={m.role}
                      tone={m.role === "Designer" ? "purple" : "neutral"}
                    />
                  </td>
                  <td className="py-3.5 px-3 text-white tabular-nums">
                    {m.totalOrders} orders
                  </td>
                  <td className="py-3.5 px-3 text-[#9A9AA6]">{m.date}</td>
                  <td className="py-3.5 px-3">
                    <StatusPill
                      status={m.active ? "Active" : "Suspended"}
                      tone={m.active ? "green" : "coral"}
                    />
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={
                          m.role === "Designer"
                            ? "/designer-view"
                            : "/manufacturer-view"
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#16161C] border border-[#252530] text-[11.5px] text-[#D4D4DC] hover:text-white hover:border-[#8B5CF6]"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteStaff(m.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#D54020]/10 border border-[#D54020]/30 text-[11.5px] text-[#F46D4E] hover:bg-[#D54020]/20 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TorCard>

      <TorModal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Staff Member"
        subtitle="Grant role-based workspace access to Tor."
      >
        <form onSubmit={handleInvite} className="space-y-3">
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Saad Mansoor"
              className={torInputClass}
            />
          </div>
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Work Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="saad@tor.io"
              className={torInputClass}
            />
          </div>
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Role
            </label>
            <select
              value={role}
              onChange={(e) =>
                setRole(e.target.value as StaffMember["role"])
              }
              className={torInputClass}
            >
              <option value="Designer">Designer</option>
              <option value="Manufacturer">Manufacturer</option>
            </select>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setInviteOpen(false)}
              className="px-3.5 py-2 rounded-[10px] bg-[#16161C] border border-[#252530] text-[12px] text-[#B4B4BE] hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-[10px] text-[12px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] via-[#8F5CF5] to-[#A97CF8] cursor-pointer"
            >
              Send Invite
            </button>
          </div>
        </form>
      </TorModal>

      {/* Staff Detail View Modal */}
      <TorModal
        open={Boolean(selectedStaff)}
        onClose={() => setSelectedStaff(null)}
        title={selectedStaff ? `${selectedStaff.name} (${selectedStaff.id})` : ""}
        subtitle={selectedStaff?.email}
      >
        {selectedStaff && (
          <div className="space-y-3 text-[13px] text-[#A1A1AA]">
            <div className="flex justify-between py-2 border-b border-[#1E1E25]">
              <span>Role</span>
              <StatusPill
                status={selectedStaff.role}
                tone={selectedStaff.role === "Designer" ? "purple" : "neutral"}
              />
            </div>
            <div className="flex justify-between py-2 border-b border-[#1E1E25]">
              <span>Total Orders</span>
              <span className="text-white font-medium tabular-nums">
                {selectedStaff.totalOrders} orders
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#1E1E25]">
              <span>Joined Date</span>
              <span className="text-white">{selectedStaff.date}</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Status</span>
              <StatusPill
                status={selectedStaff.active ? "Active" : "Suspended"}
                tone={selectedStaff.active ? "green" : "coral"}
              />
            </div>
            <div className="pt-2 flex justify-end">
              <PrimaryPurpleButton onClick={() => setSelectedStaff(null)}>
                Close
              </PrimaryPurpleButton>
            </div>
          </div>
        )}
      </TorModal>
    </div>
  );
}
