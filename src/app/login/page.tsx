"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Store,
  ShoppingCart,
  TrendingUp,
  ArrowUpRight,
  Eye,
  EyeOff,
} from "lucide-react";

const FEATURES = [
  {
    icon: Store,
    title: "Unified Tor Operations",
    desc: "Orders, products, customers, and warehouse stock synced in one place.",
  },
  {
    icon: ShoppingCart,
    title: "Connected Finance & Delivery",
    desc: "Transactions, staff accounts, and live delivery rates stay aligned.",
  },
  {
    icon: TrendingUp,
    title: "Tor AI Intelligence",
    desc: "Real-time heatmaps, quality scores, and reports built for speed.",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@tor.io");
  const [password, setPassword] = useState("••••••••••••");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div className="min-h-screen w-full bg-[#070709] text-white relative overflow-hidden flex items-center justify-center p-4 sm:p-6">
      {/* Ambient Purple Glows matching Tor theme */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-32 right-[12%] w-[520px] h-[520px] rounded-full bg-[#7B4DF2]/25 blur-[130px]" />
        <div className="absolute -bottom-40 left-[8%] w-[460px] h-[460px] rounded-full bg-[#5B21B6]/20 blur-[130px]" />
      </div>

      {/* Centered Split Login Card (Image Layout Pattern + Tor Dark Purple Theme) */}
      <div className="relative z-10 w-full max-w-[960px] tor-card-surface rounded-[24px] p-2.5 sm:p-3 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
        {/* Left Feature Panel (Purple Gradient matching mockup structure) */}
        <div className="md:col-span-6 rounded-[18px] p-7 sm:p-10 flex flex-col justify-between min-h-[420px] md:min-h-[540px] relative overflow-hidden bg-gradient-to-br from-[#161026] via-[#3B217D] to-[#8B5CF6] border border-[#C6A4FF]/20">
          {/* Subtle top-right light bloom */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#C4B5FD]/25 blur-[70px]" />

          <div className="relative z-10">
            <Image
              src="/side_logo.png"
              alt="Tor"
              width={116}
              height={34}
              priority
              className="h-7 w-auto object-contain"
            />

            <h1 className="mt-10 text-[32px] sm:text-[38px] font-bold tracking-[-0.02em] leading-none text-white uppercase">
              WELCOME BACK.
            </h1>
            <p className="mt-2.5 text-[13.5px] text-white/75 leading-relaxed">
              Sign in to your Tor workspace to manage orders, stock, and live
              analytics.
            </p>
          </div>

          <div className="relative z-10 space-y-5 mt-10">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[11px] bg-white/95 text-[#5B21B6] flex items-center justify-center shrink-0 shadow-md">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-[14px] font-semibold text-white">
                      {f.title}
                    </h2>
                    <p className="text-[12px] text-white/75 leading-snug mt-0.5">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Sign-In Form Panel (Tor Dark Surface) */}
        <div className="md:col-span-6 p-7 sm:p-12 flex flex-col justify-center">
          <div className="w-full max-w-[360px] mx-auto">
            <h2 className="text-[26px] sm:text-[28px] font-semibold tracking-[-0.02em] text-white text-center leading-tight">
              Welcome back to
              <br />
              Tor
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#D4D4DC] mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-[11px] bg-[#141418] border border-[#24242D] text-[13px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#D4D4DC] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3.5 py-2.5 pr-10 rounded-[11px] bg-[#141418] border border-[#24242D] text-[13px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7E7E8A] hover:text-white cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  className="text-[12px] font-medium text-[#A78BFA] underline underline-offset-4 hover:text-white cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-full text-[13.5px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] via-[#8F5CF5] to-[#A97CF8] border border-[#C6A4FF]/40 shadow-[0_0_26px_rgba(139,92,246,0.32)] hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Sign in</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>

            <p className="mt-5 text-center text-[12px] text-[#7E7E8A]">
              Don&apos;t have a Tor account?{" "}
              <button
                type="button"
                onClick={() => router.push("/staff-account")}
                className="text-white font-medium underline underline-offset-4 hover:text-[#A78BFA] cursor-pointer"
              >
                Create your account
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
