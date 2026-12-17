"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Eye,
  FileText,
  Send,
  Check,
  RotateCcw,
  Minus,
  Plus,
  User,
} from "lucide-react";
import { TorCard, PrimaryPurpleButton, StatusPill } from "@/components/TorUI";

interface ChatEntry {
  id: string;
  kind: "system" | "customer" | "staff";
  tone?: "neutral" | "amber" | "green";
  time?: string;
  lines?: string[];
  attachment?: string;
  actions?: boolean;
}

const INITIAL_MESSAGES: ChatEntry[] = [
  { id: "m1", kind: "system", tone: "neutral", lines: ["Order Started"] },
  {
    id: "m2",
    kind: "customer",
    time: "Friday 2:20pm",
    lines: ["Hello is my order started?"],
  },
  {
    id: "m3",
    kind: "staff",
    time: "Friday 2:20pm",
    lines: ["Yes, we're reviewing it!", "Sure thing. We'll start the design."],
  },
  {
    id: "m4",
    kind: "customer",
    time: "Friday 2:20pm",
    lines: ["Sure thing."],
  },
  {
    id: "m5",
    kind: "staff",
    time: "Friday 2:20pm",
    attachment: "Productrequirements.pdf",
  },
  { id: "m6", kind: "system", tone: "amber", lines: ["Request Revision"] },
  {
    id: "m7",
    kind: "customer",
    time: "Friday 2:20pm",
    lines: ["Sure thing."],
  },
  {
    id: "m8",
    kind: "staff",
    time: "Friday 2:20pm",
    attachment: "Productrequirements.pdf",
    actions: true,
  },
  { id: "m9", kind: "system", tone: "green", lines: ["Order Accepted."] },
];

const TRACKING_STAGES = [
  { label: "Printing Stage", done: true },
  { label: "Embroidery Stage", done: true },
  { label: "Stitching Stage", done: false },
  { label: "Quality Check", done: false },
  { label: "In Transit", done: false },
  { label: "Final Check", done: false },
  { label: "Out for Delivery", done: false },
];

export default function OrderViewPage() {
  const [messages, setMessages] = useState<ChatEntry[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");
  const [orderStatus, setOrderStatus] = useState("Order Accepted");
  const [openSections, setOpenSections] = useState({
    details: true,
    crest: true,
    sponsors: true,
    tracking: true,
  });

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        kind: "customer",
        time: "Just now",
        lines: [draft.trim()],
      },
    ]);
    setDraft("");
  };

  const handleAction = (type: "accept" | "revision") => {
    if (type === "accept") {
      setOrderStatus("Order Accepted");
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          kind: "system",
          tone: "green",
          lines: ["Order Accepted."],
        },
      ]);
    } else {
      setOrderStatus("Revision Requested");
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          kind: "system",
          tone: "amber",
          lines: ["Request Revision"],
        },
      ]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Breadcrumb / Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/orders"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12px] text-[#C8C8D2] hover:text-white hover:border-[#3A3A48] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Orders</span>
          </Link>
          <h1 className="text-[20px] font-medium tracking-[-0.02em] text-white">
            Order View <span className="text-[#8B5CF6] font-mono">#2341878</span>
          </h1>
        </div>
        <StatusPill
          status={`Status: ${orderStatus}`}
          tone={orderStatus === "Order Accepted" ? "green" : "amber"}
        />
      </div>

      {/* Main 12-Col Grid matching Image Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left 8 Columns: Status Bar + Order Chat & Activity */}
        <div className="lg:col-span-8 space-y-3">
          <TorCard className="px-5 py-3 flex items-center justify-center">
            <span className="text-[13px] font-medium text-white flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  orderStatus === "Order Accepted"
                    ? "bg-[#97D44B] shadow-[0_0_8px_#97D44B]"
                    : "bg-[#FBBF24] shadow-[0_0_8px_#FBBF24]"
                }`}
              />
              Status: {orderStatus}
            </span>
          </TorCard>

          <TorCard className="p-5 flex flex-col gap-3">
            {/* TOR Presence Header */}
            <div className="pb-3 border-b border-[#1E1E25] flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#97D44B]" />
                  <span className="text-[13.5px] font-semibold tracking-wide text-white">
                    TOR
                  </span>
                </div>
                <p className="text-[11px] text-[#7E7E8A] mt-0.5">
                  last seen 45 minutes ago
                </p>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#16161C] border border-[#252530] text-[#A1A1AA]">
                Live Order Thread
              </span>
            </div>

            {/* Messages & System Events */}
            <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
              {messages.map((msg) => {
                if (msg.kind === "system") {
                  const bannerStyle =
                    msg.tone === "green"
                      ? "bg-[#97D44B]/10 border-[#97D44B]/35 text-[#97D44B]"
                      : msg.tone === "amber"
                      ? "bg-[#F59E0B]/10 border-[#F59E0B]/35 text-[#FBBF24]"
                      : "bg-[#17171D] border-[#252530] text-[#D4D4DC]";
                  return (
                    <div
                      key={msg.id}
                      className={`w-full py-2 px-4 rounded-[10px] border text-center text-[12px] font-medium ${bannerStyle}`}
                    >
                      {msg.lines?.[0]}
                    </div>
                  );
                }

                if (msg.kind === "customer") {
                  return (
                    <div
                      key={msg.id}
                      className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029] flex items-center justify-end gap-3"
                    >
                      <div className="text-right">
                        <div className="text-[10.5px] text-[#7E7E8A]">
                          {msg.time}
                        </div>
                        {msg.lines?.map((l, i) => (
                          <p
                            key={i}
                            className="text-[13px] text-white mt-0.5"
                          >
                            {l}
                          </p>
                        ))}
                      </div>
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7B4DF2] to-[#B08BFF] border border-[#C6A4FF]/40 flex items-center justify-center text-white shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={msg.id}
                    className="p-3.5 rounded-[12px] bg-[#141419] border border-[#202029] flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#1E1E28] border border-[#2E2E3A] flex items-center justify-center text-[#A78BFA] font-semibold text-[12px] shrink-0">
                      T
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10.5px] text-[#7E7E8A]">
                        {msg.time}
                      </div>
                      {msg.lines?.map((l, i) => (
                        <p key={i} className="text-[13px] text-white mt-0.5">
                          {l}
                        </p>
                      ))}

                      {msg.attachment && (
                        <div className="mt-2 inline-flex items-center gap-2.5 px-3 py-2 rounded-[10px] bg-[#101014] border border-[#262632] text-[12px] text-[#E4E4EC]">
                          <FileText className="w-3.5 h-3.5 text-[#A78BFA]" />
                          <span>{msg.attachment}</span>
                          <Download className="w-3.5 h-3.5 text-[#7E7E8A] hover:text-white cursor-pointer" />
                        </div>
                      )}

                      {msg.actions && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleAction("accept")}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[9px] text-[12px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] to-[#9F6BF8] border border-[#C6A4FF]/35 cursor-pointer hover:brightness-110"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAction("revision")}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[9px] text-[12px] font-medium text-[#D4D4DC] bg-[#17171D] border border-[#2A2A35] hover:text-white hover:border-[#3D3D4D] cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Request Revision
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chat Input Footer */}
            <form
              onSubmit={handleSend}
              className="pt-3 border-t border-[#1E1E25] flex items-center gap-2.5"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type Here!"
                className="flex-1 px-3.5 py-2.5 rounded-[11px] bg-[#141418] border border-[#24242D] text-[13px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6]"
              />
              <PrimaryPurpleButton
                onClick={() => {
                  if (draft.trim()) {
                    handleSend({
                      preventDefault: () => {},
                    } as React.FormEvent);
                  }
                }}
                icon={<Send className="w-3.5 h-3.5" />}
              >
                Send
              </PrimaryPurpleButton>
            </form>
          </TorCard>
        </div>

        {/* Right 4 Columns: Details, Crest, Sponsor Logos, Order Tracking */}
        <div className="lg:col-span-4 space-y-4">
          {/* 1. Details */}
          <TorCard className="p-5">
            <button
              type="button"
              onClick={() => toggleSection("details")}
              className="w-full flex items-center justify-between text-[14.5px] font-medium text-white cursor-pointer"
            >
              <span>Details</span>
              {openSections.details ? (
                <Minus className="w-4 h-4 text-[#7E7E8A]" />
              ) : (
                <Plus className="w-4 h-4 text-[#7E7E8A]" />
              )}
            </button>
            {openSections.details && (
              <div className="mt-4 space-y-2.5">
                <div className="px-3.5 py-2.5 rounded-[10px] bg-[#141419] border border-[#22222B] flex items-center justify-between text-[12.5px]">
                  <span className="text-[#8A8A96]">Club Name</span>
                  <span className="text-white font-medium">
                    Manchester United
                  </span>
                </div>
                <div className="px-3.5 py-2.5 rounded-[10px] bg-[#141419] border border-[#22222B] flex items-center justify-between text-[12.5px]">
                  <span className="text-[#8A8A96]">Order Number</span>
                  <span className="text-white font-mono">#2341878</span>
                </div>
                <div className="px-3.5 py-2.5 rounded-[10px] bg-[#141419] border border-[#22222B] flex items-center justify-between text-[12.5px]">
                  <span className="text-[#8A8A96]">Total Amount</span>
                  <span className="text-[#97D44B] font-semibold tabular-nums">
                    $548.00
                  </span>
                </div>
              </div>
            )}
          </TorCard>

          {/* 2. Crest */}
          <TorCard className="p-5">
            <button
              type="button"
              onClick={() => toggleSection("crest")}
              className="w-full flex items-center justify-between text-[14.5px] font-medium text-white cursor-pointer"
            >
              <span>Crest</span>
              {openSections.crest ? (
                <Minus className="w-4 h-4 text-[#7E7E8A]" />
              ) : (
                <Plus className="w-4 h-4 text-[#7E7E8A]" />
              )}
            </button>
            {openSections.crest && (
              <div className="mt-4">
                <div className="px-3.5 py-2.5 rounded-[10px] bg-[#141419] border border-[#22222B] flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2 text-[#E4E4EC] truncate">
                    <FileText className="w-3.5 h-3.5 text-[#A78BFA] shrink-0" />
                    <span className="truncate">
                      tech-design-requirements.svg
                    </span>
                  </span>
                  <Download className="w-3.5 h-3.5 text-[#8A8A96] hover:text-white shrink-0" />
                </div>
              </div>
            )}
          </TorCard>

          {/* 3. Sponsor Logos */}
          <TorCard className="p-5">
            <button
              type="button"
              onClick={() => toggleSection("sponsors")}
              className="w-full flex items-center justify-between text-[14.5px] font-medium text-white cursor-pointer"
            >
              <span>Sponsor Logos</span>
              {openSections.sponsors ? (
                <Minus className="w-4 h-4 text-[#7E7E8A]" />
              ) : (
                <Plus className="w-4 h-4 text-[#7E7E8A]" />
              )}
            </button>
            {openSections.sponsors && (
              <div className="mt-4 space-y-2.5">
                {["Logo1.pdf", "Logo2.pdf"].map((file) => (
                  <div
                    key={file}
                    className="px-3.5 py-2.5 rounded-[10px] bg-[#141419] border border-[#22222B] flex items-center justify-between text-[12.5px]"
                  >
                    <span className="flex items-center gap-2 text-[#E4E4EC]">
                      <FileText className="w-3.5 h-3.5 text-[#A78BFA]" />
                      {file}
                    </span>
                    <Download className="w-3.5 h-3.5 text-[#8A8A96] hover:text-white" />
                  </div>
                ))}
                <div className="px-3.5 py-2.5 rounded-[10px] bg-[#141419] border border-[#22222B] flex items-center justify-between text-[12.5px]">
                  <span className="text-[#E4E4EC]">Order Details</span>
                  <Eye className="w-3.5 h-3.5 text-[#A78BFA]" />
                </div>
              </div>
            )}
          </TorCard>

          {/* 4. Order Tracking */}
          <TorCard className="p-5">
            <button
              type="button"
              onClick={() => toggleSection("tracking")}
              className="w-full flex items-center justify-between text-[14.5px] font-medium text-white cursor-pointer"
            >
              <span>Order Tracking</span>
              {openSections.tracking ? (
                <Minus className="w-4 h-4 text-[#7E7E8A]" />
              ) : (
                <Plus className="w-4 h-4 text-[#7E7E8A]" />
              )}
            </button>
            {openSections.tracking && (
              <div className="mt-4">
                <div className="px-3.5 py-2.5 rounded-[10px] bg-[#141419] border border-[#22222B] flex items-center justify-between text-[12px] mb-4">
                  <span className="text-[#8A8A96]">Tracking ID</span>
                  <span className="font-mono text-white">274HD-8847639</span>
                </div>

                <div className="space-y-2.5">
                  {TRACKING_STAGES.map((stage, idx) => (
                    <div key={stage.label} className="flex items-center gap-3">
                      <div className="flex flex-col items-center">
                        <span
                          className={`w-3 h-3 rounded-full border ${
                            stage.done
                              ? "bg-[#8B5CF6] border-[#C6A4FF] shadow-[0_0_10px_rgba(139,92,246,0.6)]"
                              : "bg-[#1A1A22] border-[#2E2E3A]"
                          }`}
                        />
                        {idx < TRACKING_STAGES.length - 1 && (
                          <span
                            className={`w-[1.5px] h-4 mt-1 ${
                              stage.done ? "bg-[#8B5CF6]/60" : "bg-[#24242E]"
                            }`}
                          />
                        )}
                      </div>

                      <div
                        className={`flex-1 py-2 px-3.5 rounded-[10px] text-center text-[12px] font-medium border ${
                          stage.done
                            ? "bg-gradient-to-r from-[#7B4DF2] to-[#9F6BF8] border-[#C6A4FF]/35 text-white shadow-[0_0_16px_rgba(139,92,246,0.2)]"
                            : "bg-[#141419] border-[#22222B] text-[#7E7E8A]"
                        }`}
                      >
                        {stage.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TorCard>
        </div>
      </div>
    </div>
  );
}
