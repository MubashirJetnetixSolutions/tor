import React from "react";
import { ArrowUpRight, X } from "lucide-react";

export function TorCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`tor-card-surface rounded-[18px] ${className}`}>
      {children}
    </div>
  );
}

export function TrendPill({
  value,
  positive = true,
}: {
  value: string;
  positive?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-[3px] rounded-full text-[11px] font-semibold leading-none tracking-tight ${
        positive
          ? "bg-[#97D44B] text-[#0B1404]"
          : "bg-[#D54020] text-white"
      }`}
    >
      <span className="text-[8px]">{positive ? "▲" : "▼"}</span>
      <span>{value}</span>
    </span>
  );
}

export function ActionArrowButton({
  onClick,
  label = "Open details",
}: {
  onClick?: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="w-8 h-8 rounded-full border border-[#262630] bg-[#141418] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#3A3A48] transition-colors shrink-0"
    >
      <ArrowUpRight className="w-3.5 h-3.5" />
    </button>
  );
}

export function PrimaryPurpleButton({
  children,
  onClick,
  icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-[11px] text-[12.5px] font-medium text-white bg-gradient-to-r from-[#7B4DF2] via-[#8F5CF5] to-[#A97CF8] border border-[#C6A4FF]/40 shadow-[0_0_24px_rgba(139,92,246,0.28)] hover:brightness-110 transition-all cursor-pointer"
    >
      <span>{children}</span>
      {icon}
    </button>
  );
}

export function StatusPill({
  status,
  tone = "neutral",
}: {
  status: string;
  tone?: "green" | "purple" | "coral" | "amber" | "neutral";
}) {
  const styles: Record<string, string> = {
    green: "bg-[#97D44B]/15 text-[#97D44B] border-[#97D44B]/30",
    purple: "bg-[#8B5CF6]/15 text-[#B794FF] border-[#8B5CF6]/30",
    coral: "bg-[#D54020]/15 text-[#F46D4E] border-[#D54020]/30",
    amber: "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]/30",
    neutral: "bg-[#1B1B22] text-[#A1A1AA] border-[#2A2A34]",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${styles[tone]}`}
    >
      {status}
    </span>
  );
}

export const torInputClass =
  "w-full px-3 py-2 rounded-[10px] bg-[#141418] border border-[#24242D] text-[12.5px] text-white placeholder:text-[#6B6B76] focus:outline-none focus:border-[#8B5CF6]";

export function TorModal({
  open,
  onClose,
  title,
  subtitle,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[88vh] overflow-y-auto tor-card-surface rounded-[18px] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-[16px] font-semibold text-white">{title}</h3>
            {subtitle && (
              <p className="text-[12px] text-[#7E7E8A] mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-7 h-7 rounded-[8px] bg-[#16161C] border border-[#252530] flex items-center justify-center text-[#8A8A96] hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
