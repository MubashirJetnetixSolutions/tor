"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Plus,
  Eye,
} from "lucide-react";
import {
  TorCard,
  TrendPill,
  ActionArrowButton,
  PrimaryPurpleButton,
  StatusPill,
  TorModal,
  torInputClass,
} from "@/components/TorUI";

type OrderStatus = "Completed" | "Processing" | "Pending" | "Cancelled";

interface OrderItem {
  id: string;
  customer: string;
  email: string;
  items: number;
  total: string;
  payment: string;
  date: string;
  status: OrderStatus;
}

const INITIAL_ORDERS: OrderItem[] = [
  {
    id: "#TOR-8941",
    customer: "Amina Tariq",
    email: "amina.t@example.com",
    items: 3,
    total: "$428.00",
    payment: "Card •••• 4242",
    date: "Apr 01, 2026",
    status: "Completed",
  },
  {
    id: "#TOR-8940",
    customer: "Zainab Malik",
    email: "zainab.m@example.com",
    items: 1,
    total: "$149.00",
    payment: "COD",
    date: "Apr 01, 2026",
    status: "Processing",
  },
  {
    id: "#TOR-8939",
    customer: "Hassan Raza",
    email: "hassan.r@example.com",
    items: 5,
    total: "$890.50",
    payment: "Apple Pay",
    date: "Mar 31, 2026",
    status: "Completed",
  },
  {
    id: "#TOR-8938",
    customer: "Bilal Ahmed",
    email: "bilal.a@example.com",
    items: 2,
    total: "$210.00",
    payment: "Card •••• 8819",
    date: "Mar 31, 2026",
    status: "Pending",
  },
  {
    id: "#TOR-8937",
    customer: "Sanaullah Khan",
    email: "sana.k@example.com",
    items: 1,
    total: "$79.00",
    payment: "COD",
    date: "Mar 30, 2026",
    status: "Cancelled",
  },
  {
    id: "#TOR-8936",
    customer: "Ayesha Siddiqui",
    email: "ayesha.s@example.com",
    items: 4,
    total: "$512.00",
    payment: "Card •••• 1004",
    date: "Mar 30, 2026",
    status: "Completed",
  },
];

const STATUS_TONE: Record<
  OrderStatus,
  "green" | "purple" | "amber" | "coral"
> = {
  Completed: "green",
  Processing: "purple",
  Pending: "amber",
  Cancelled: "coral",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [filter, setFilter] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [itemCount, setItemCount] = useState("2");
  const [paymentMethod, setPaymentMethod] = useState("Card •••• 4242");
  const [totalAmount, setTotalAmount] = useState("249.00");
  const [orderStatus, setOrderStatus] = useState<OrderStatus>("Processing");

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    const nextNum = 8942 + orders.length - INITIAL_ORDERS.length;
    const newOrder: OrderItem = {
      id: `#TOR-${nextNum}`,
      customer: customerName.trim(),
      email: customerEmail.trim() || "customer@tor.io",
      items: Math.max(1, Number(itemCount) || 1),
      total: `$${(Number(totalAmount) || 0).toFixed(2)}`,
      payment: paymentMethod,
      date: "Apr 01, 2026",
      status: orderStatus,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCustomerName("");
    setCustomerEmail("");
    setItemCount("2");
    setTotalAmount("249.00");
    setCreateOpen(false);
  };

  const filtered = orders.filter((o) => {
    const matchesStatus = filter === "All" || o.status === filter;
    const matchesQuery =
      o.id.toLowerCase().includes(query.toLowerCase()) ||
      o.customer.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
            Orders
          </h1>
          <p className="text-[12.5px] text-[#7E7E8A] mt-0.5">
            Track fulfillment, payment verification, and dispatch queues across
            Tor.
          </p>
        </div>
        <PrimaryPurpleButton
          onClick={() => setCreateOpen(true)}
          icon={<Plus className="w-3.5 h-3.5" />}
        >
          Create Order
        </PrimaryPurpleButton>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <ShoppingBag className="w-4 h-4 text-[#A78BFA]" /> Total Orders
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              1,482
            </span>
            <TrendPill value="+8%" positive />
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <CheckCircle2 className="w-4 h-4 text-[#97D44B]" /> Fulfilled
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              1,310
            </span>
            <TrendPill value="+11%" positive />
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <Clock className="w-4 h-4 text-[#FBBF24]" /> In Processing
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              124
            </span>
            <TrendPill value="+3%" positive />
          </div>
        </TorCard>

        <TorCard className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[13px] text-[#C8C8D2]">
              <XCircle className="w-4 h-4 text-[#D54020]" /> Cancelled
            </span>
            <ActionArrowButton />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[32px] font-normal text-white tabular-nums">
              48
            </span>
            <TrendPill value="-2%" positive={false} />
          </div>
        </TorCard>
      </div>

      {/* Table Card */}
      <TorCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-1 bg-[#141418] border border-[#22222B] rounded-[11px] p-1">
            {["All", "Completed", "Processing", "Pending", "Cancelled"].map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 rounded-[8px] text-[12px] font-medium transition-colors cursor-pointer ${
                    filter === tab
                      ? "bg-white text-[#09090B]"
                      : "text-[#9494A0] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#7E7E8A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order ID or customer..."
              className="w-full pl-9 pr-3 py-2 rounded-[10px] bg-[#141418] border border-[#22222B] text-[12.5px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E1E25] text-[11px] uppercase tracking-wider text-[#71717A]">
                <th className="py-3 px-3 font-medium">Order ID</th>
                <th className="py-3 px-3 font-medium">Customer</th>
                <th className="py-3 px-3 font-medium">Items</th>
                <th className="py-3 px-3 font-medium">Payment</th>
                <th className="py-3 px-3 font-medium">Date</th>
                <th className="py-3 px-3 font-medium">Total</th>
                <th className="py-3 px-3 font-medium">Status</th>
                <th className="py-3 px-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18181F] text-[13px]">
              {filtered.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-[#141418] transition-colors"
                >
                  <td className="py-3.5 px-3 font-mono text-[12.5px] text-white">
                    {order.id}
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="text-white font-medium">
                      {order.customer}
                    </div>
                    <div className="text-[11px] text-[#7E7E8A]">
                      {order.email}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-[#B4B4BE]">
                    {order.items} pcs
                  </td>
                  <td className="py-3.5 px-3 text-[#9A9AA6]">
                    {order.payment}
                  </td>
                  <td className="py-3.5 px-3 text-[#9A9AA6]">{order.date}</td>
                  <td className="py-3.5 px-3 font-medium text-white tabular-nums">
                    {order.total}
                  </td>
                  <td className="py-3.5 px-3">
                    <StatusPill
                      status={order.status}
                      tone={STATUS_TONE[order.status]}
                    />
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href="/order-view"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#16161C] border border-[#252530] text-[11.5px] text-[#D4D4DC] hover:text-white hover:border-[#8B5CF6]"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TorCard>

      {/* Create Order Modal */}
      <TorModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Order"
        subtitle="Add a new Tor fulfillment order to the queue."
      >
        <form onSubmit={handleCreateOrder} className="space-y-3">
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Customer Name
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Omar Farooq"
              className={torInputClass}
            />
          </div>
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Customer Email
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="omar@example.com"
              className={torInputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Items
              </label>
              <input
                type="number"
                min={1}
                value={itemCount}
                onChange={(e) => setItemCount(e.target.value)}
                className={torInputClass}
              />
            </div>
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Total (USD)
              </label>
              <input
                type="number"
                min={1}
                step="0.01"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                className={torInputClass}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Payment
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className={torInputClass}
              >
                <option value="Card •••• 4242">Card •••• 4242</option>
                <option value="COD">COD</option>
                <option value="Apple Pay">Apple Pay</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Status
              </label>
              <select
                value={orderStatus}
                onChange={(e) => setOrderStatus(e.target.value as OrderStatus)}
                className={torInputClass}
              >
                <option value="Processing">Processing</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="px-3.5 py-2 rounded-[10px] bg-[#16161C] border border-[#252530] text-[12px] text-[#B4B4BE] hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-[10px] text-[12px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] via-[#8F5CF5] to-[#A97CF8] cursor-pointer"
            >
              Save Order
            </button>
          </div>
        </form>
      </TorModal>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <TorCard className="w-full max-w-md p-6 border-[#2A2A36]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-semibold text-white">
                Order {selectedOrder.id}
              </h3>
              <StatusPill
                status={selectedOrder.status}
                tone={STATUS_TONE[selectedOrder.status]}
              />
            </div>
            <div className="space-y-2.5 text-[13px] text-[#A1A1AA]">
              <div className="flex justify-between">
                <span>Customer</span>
                <span className="text-white">{selectedOrder.customer}</span>
              </div>
              <div className="flex justify-between">
                <span>Email</span>
                <span className="text-white">{selectedOrder.email}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Method</span>
                <span className="text-white">{selectedOrder.payment}</span>
              </div>
              <div className="flex justify-between">
                <span>Items</span>
                <span className="text-white">{selectedOrder.items} items</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#1E1E25]">
                <span className="font-medium text-white">Total Amount</span>
                <span className="font-semibold text-[#A78BFA]">
                  {selectedOrder.total}
                </span>
              </div>
            </div>
            <div className="mt-5 flex justify-end">
              <PrimaryPurpleButton onClick={() => setSelectedOrder(null)}>
                Close
              </PrimaryPurpleButton>
            </div>
          </TorCard>
        </div>
      )}
    </div>
  );
}
