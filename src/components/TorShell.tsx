"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  ShoppingBag,
  UserCog,
  Package,
  Users,
  ArrowLeftRight,
  FileBarChart2,
  Boxes,
  Truck,
  Search,
  Bell,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: LayoutGrid },
  { label: "Orders", href: "/orders", icon: ShoppingBag },
  { label: "Staff Account", href: "/staff-account", icon: UserCog },
  { label: "Product", href: "/product", icon: Package },
  { label: "Customer", href: "/customer", icon: Users },
  { label: "Transaction", href: "/transaction", icon: ArrowLeftRight },
  { label: "Report", href: "/report", icon: FileBarChart2 },
  { label: "Stock", href: "/stock", icon: Boxes },
  { label: "Delivery Rates", href: "/delivery-rates", icon: Truck },
];

export function TorShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

  const filteredNav = NAV_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (pathname === "/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#070709] text-white flex flex-col">
      {/* Top Bar — Exact Mockup Card-Style Header (#161618 bg + border) */}
      <div className="w-full  mx-auto px-4 sm:px-6 pt-4 pb-1 relative z-30">
        <header className="w-full tor-card-surface rounded-[18px] px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3">
          {/* Left: Brand Wordmark */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="xl:hidden p-2 rounded-[10px] bg-[#101013] border border-[#24242B] text-[#A1A1AA] hover:text-white"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
            <Link
              href="/"
              className="flex items-center hover:opacity-90 transition-opacity"
            >
              <Image
                src="/side_logo.png"
                alt="Tor"
                width={110}
                height={32}
                priority
                className="h-7 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Center: Segmented Pill Navigation (Exact Image Geometry) */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center bg-[#0D0D10] border border-[#282830] rounded-full p-[3px] gap-[3px]"
          >
            {NAV_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              const shapeClass =
                idx === 0
                  ? "rounded-l-full rounded-r-[6px] pl-3.5 pr-3"
                  : idx === NAV_ITEMS.length - 1
                    ? "rounded-r-full rounded-l-[6px] pl-3 pr-3.5"
                    : "rounded-[6px] px-2.5";

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 py-[6px] text-[12px] font-medium whitespace-nowrap border transition-all ${shapeClass} ${isActive
                    ? "bg-[#FFFFFF] text-[#09090B] border-white shadow-sm"
                    : "bg-[#16161A] text-[#E4E4EC] border-[#26262F] hover:bg-[#1E1E24] hover:text-white"
                    }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Grouped Search, Bell, Avatar Pill Cluster (Exact Image Geometry) */}
          <div className="flex items-center bg-[#0D0D10] border border-[#282830] rounded-full p-[3px] gap-[3px] relative shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              className="w-9 h-8 rounded-l-full rounded-r-[6px] bg-[#16161A] border border-[#26262F] flex items-center justify-center text-[#D4D4DC] hover:text-white hover:bg-[#1E1E24] transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              className="relative w-8 h-8 rounded-[6px] bg-[#16161A] border border-[#26262F] flex items-center justify-center text-[#D4D4DC] hover:text-white hover:bg-[#1E1E24] transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-3.5 h-3.5" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#97D44B]" />
            </button>

            <Link
              href="/staff-account"
              className="w-8 h-8 rounded-[6px] bg-gradient-to-br from-[#7B4DF2] via-[#8F5CF5] to-[#B08BFF] border border-[#C6A4FF]/40 flex items-center justify-center text-white shadow-[0_0_12px_rgba(139,92,246,0.35)]"
              aria-label="Staff account"
            >
              <User className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/login"
              className="h-8 px-2.5 rounded-r-full rounded-l-[6px] bg-[#16161A] border border-[#26262F] flex items-center gap-1.5 text-[11.5px] font-medium text-[#E4E4EC] hover:text-white hover:bg-[#1E1E24] transition-colors"
              aria-label="Logout"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5 text-[#A78BFA]" />
              <span className="hidden sm:inline">Logout</span>
            </Link>

            {/* Quick Search Popover */}
            {searchOpen && (
              <div className="absolute right-0 top-11 w-72 rounded-[14px] bg-[#121216] border border-[#252530] p-3 shadow-2xl z-50">
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Jump to Tor page..."
                  className="w-full px-3 py-2 rounded-[9px] bg-[#0B0B0E] border border-[#22222B] text-[12.5px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6]"
                />
                <div className="mt-2 max-h-56 overflow-y-auto space-y-1">
                  {filteredNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-[8px] text-[12.5px] text-[#B4B4BE] hover:bg-[#1B1B22] hover:text-white"
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] text-[#6B6B76]">
                        {item.href}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Notifications Popover */}
            {notifOpen && (
              <div className="absolute right-0 top-11 w-80 rounded-[14px] bg-[#121216] border border-[#252530] p-3.5 shadow-2xl z-50">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[12.5px] font-semibold text-white">
                    Tor Alerts
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#8B5CF6]/20 text-[#B794FF]">
                    2 new
                  </span>
                </div>
                <div className="space-y-2 text-[12px]">
                  <div className="p-2.5 rounded-[10px] bg-[#17171D] border border-[#23232D]">
                    <p className="text-white font-medium">
                      Low Stock Alert: 3 SKUs
                    </p>
                    <p className="text-[#858592] text-[11px] mt-0.5">
                      Tor Wireless Hub &amp; 2 items below reorder threshold.
                    </p>
                  </div>
                  <div className="p-2.5 rounded-[10px] bg-[#17171D] border border-[#23232D]">
                    <p className="text-white font-medium">
                      +12% Morning Order Surge
                    </p>
                    <p className="text-[#858592] text-[11px] mt-0.5">
                      Peak engagement recorded between 8am – 12pm.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </header>
      </div>

      {/* Tablet / Mobile Navigation Bar */}
      {mobileMenuOpen && (
        <div className="xl:hidden px-4 sm:px-6 pb-2">
          <div className="flex flex-wrap gap-1.5 bg-[#0E0E12] border border-[#1E1E26] rounded-[14px] p-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-[12px] font-medium ${isActive
                    ? "bg-[#FFFFFF] text-[#09090B]"
                    : "text-[#9494A0] hover:text-white bg-[#15151B]"
                    }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-Width Page Content */}
      <main className="flex-1 px-4 sm:px-6 py-4  w-full mx-auto">
        {children}
      </main>
    </div>
  );
}
