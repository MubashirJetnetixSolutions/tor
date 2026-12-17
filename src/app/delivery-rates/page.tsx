"use client";

import React, { useState } from "react";
import { Truck, MapPin, Calculator, Plus } from "lucide-react";
import {
  TorCard,
  PrimaryPurpleButton,
  StatusPill,
  ActionArrowButton,
  TorModal,
  torInputClass,
} from "@/components/TorUI";

interface DeliveryRate {
  id: string;
  courier: string;
  zone: string;
  tier: string;
  baseRate: number;
  perKg: number;
  eta: string;
  enabled: boolean;
}

const INITIAL_RATES: DeliveryRate[] = [
  {
    id: "DR-01",
    courier: "Tor Express",
    zone: "Metro (Lahore, Karachi, Islamabad)",
    tier: "Same-Day",
    baseRate: 4.5,
    perKg: 1.2,
    eta: "4 – 8 hrs",
    enabled: true,
  },
  {
    id: "DR-02",
    courier: "TCS Priority",
    zone: "Nationwide Tier 1",
    tier: "Next-Day",
    baseRate: 3.2,
    perKg: 0.9,
    eta: "1 – 2 days",
    enabled: true,
  },
  {
    id: "DR-03",
    courier: "Leopards Standard",
    zone: "Nationwide Tier 2 & Rural",
    tier: "Standard",
    baseRate: 2.4,
    perKg: 0.75,
    eta: "3 – 5 days",
    enabled: true,
  },
  {
    id: "DR-04",
    courier: "DHL Global",
    zone: "GCC & International",
    tier: "Air Express",
    baseRate: 18.0,
    perKg: 6.5,
    eta: "3 – 6 days",
    enabled: false,
  },
];

export default function DeliveryRatesPage() {
  const [rates, setRates] = useState<DeliveryRate[]>(INITIAL_RATES);
  const [weightKg, setWeightKg] = useState<number>(2);
  const [selectedId, setSelectedId] = useState<string>("DR-01");
  const [addOpen, setAddOpen] = useState(false);
  const [courier, setCourier] = useState("");
  const [zone, setZone] = useState("");
  const [tier, setTier] = useState("Express");
  const [baseRate, setBaseRate] = useState("4.00");
  const [perKg, setPerKg] = useState("1.10");
  const [eta, setEta] = useState("1 – 2 days");

  const handleAddZone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courier.trim() || !zone.trim()) return;
    const newRate: DeliveryRate = {
      id: `DR-0${rates.length + 1}`,
      courier: courier.trim(),
      zone: zone.trim(),
      tier,
      baseRate: Number(baseRate) || 0,
      perKg: Number(perKg) || 0,
      eta: eta.trim() || "2 – 3 days",
      enabled: true,
    };
    setRates((prev) => [...prev, newRate]);
    setCourier("");
    setZone("");
    setAddOpen(false);
  };

  const toggleRate = (id: string) => {
    setRates((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const selectedTier =
    rates.find((r) => r.id === selectedId) || INITIAL_RATES[0];
  const estimatedCost = (
    selectedTier.baseRate +
    selectedTier.perKg * Math.max(0, weightKg)
  ).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-medium tracking-[-0.02em] text-white">
            Delivery Rates
          </h1>
          <p className="text-[12.5px] text-[#7E7E8A] mt-0.5">
            Configure courier tariffs, shipping zones, and real-time parcel rate
            estimates.
          </p>
        </div>
        <PrimaryPurpleButton
          onClick={() => setAddOpen(true)}
          icon={<Plus className="w-3.5 h-3.5" />}
        >
          Add Shipping Zone
        </PrimaryPurpleButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Rate Table */}
        <TorCard className="lg:col-span-8 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[14.5px] font-medium text-[#E4E4EC] flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#A78BFA]" /> Active Courier Tiers
            </h2>
            <ActionArrowButton />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1E1E25] text-[11px] uppercase tracking-wider text-[#71717A]">
                  <th className="py-3 px-3 font-medium">Courier</th>
                  <th className="py-3 px-3 font-medium">Zone</th>
                  <th className="py-3 px-3 font-medium">Base</th>
                  <th className="py-3 px-3 font-medium">Per Kg</th>
                  <th className="py-3 px-3 font-medium">ETA</th>
                  <th className="py-3 px-3 font-medium">Status</th>
                  <th className="py-3 px-3 font-medium text-right">Toggle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#18181F] text-[13px]">
                {rates.map((r) => (
                  <tr key={r.id} className="hover:bg-[#141418]">
                    <td className="py-3.5 px-3">
                      <div className="text-white font-medium">{r.courier}</div>
                      <div className="text-[11px] text-[#8B5CF6]">{r.tier}</div>
                    </td>
                    <td className="py-3.5 px-3 text-[#B4B4BE]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#7E7E8A]" /> {r.zone}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-white tabular-nums">
                      ${r.baseRate.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-3 text-[#B4B4BE] tabular-nums">
                      ${r.perKg.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-3 text-[#9A9AA6]">{r.eta}</td>
                    <td className="py-3.5 px-3">
                      <StatusPill
                        status={r.enabled ? "Enabled" : "Paused"}
                        tone={r.enabled ? "green" : "neutral"}
                      />
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => toggleRate(r.id)}
                        className="px-3 py-1 rounded-[8px] bg-[#16161C] border border-[#252530] text-[11.5px] text-white hover:border-[#8B5CF6] cursor-pointer"
                      >
                        {r.enabled ? "Pause" : "Enable"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TorCard>

        {/* Interactive Rate Calculator */}
        <TorCard className="lg:col-span-4 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[14.5px] font-medium text-[#E4E4EC] mb-4">
              <Calculator className="w-4 h-4 text-[#A78BFA]" /> Quick Rate
              Estimator
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
                  Courier &amp; Zone
                </label>
                <select
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full px-3 py-2 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12.5px] text-white focus:outline-none focus:border-[#8B5CF6]"
                >
                  {rates.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.courier} — {r.tier}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11.5px] text-[#8A8A96] mb-1.5">
                  Parcel Weight (kg)
                </label>
                <input
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12.5px] text-white focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-[14px] bg-gradient-to-br from-[#7B4DF2]/20 to-[#141418] border border-[#8B5CF6]/30">
            <div className="text-[11px] text-[#A1A1AA]">
              Estimated Shipping Fee
            </div>
            <div className="text-[32px] font-normal text-white mt-1 tabular-nums">
              ${estimatedCost}
            </div>
            <div className="text-[11px] text-[#A78BFA] mt-1">
              ETA: {selectedTier.eta}
            </div>
          </div>
        </TorCard>
      </div>

      <TorModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Shipping Zone"
        subtitle="Configure a new courier tariff and delivery SLA."
      >
        <form onSubmit={handleAddZone} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Courier Name
              </label>
              <input
                type="text"
                required
                value={courier}
                onChange={(e) => setCourier(e.target.value)}
                placeholder="e.g. Trax Express"
                className={torInputClass}
              />
            </div>
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Service Tier
              </label>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className={torInputClass}
              >
                <option value="Same-Day">Same-Day</option>
                <option value="Next-Day">Next-Day</option>
                <option value="Express">Express</option>
                <option value="Standard">Standard</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[11.5px] text-[#8A8A96] mb-1">
              Coverage Zone
            </label>
            <input
              type="text"
              required
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              placeholder="e.g. Multan, Bahawalpur & South Punjab"
              className={torInputClass}
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Base ($)
              </label>
              <input
                type="number"
                min={0}
                step="0.1"
                value={baseRate}
                onChange={(e) => setBaseRate(e.target.value)}
                className={torInputClass}
              />
            </div>
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                Per Kg ($)
              </label>
              <input
                type="number"
                min={0}
                step="0.1"
                value={perKg}
                onChange={(e) => setPerKg(e.target.value)}
                className={torInputClass}
              />
            </div>
            <div>
              <label className="block text-[11.5px] text-[#8A8A96] mb-1">
                ETA
              </label>
              <input
                type="text"
                value={eta}
                onChange={(e) => setEta(e.target.value)}
                className={torInputClass}
              />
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
              Save Zone
            </button>
          </div>
        </form>
      </TorModal>
    </div>
  );
}
