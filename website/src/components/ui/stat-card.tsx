import * as React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  icon: React.ReactNode;
  iconBgColor?: string;
  iconColor?: string;
}

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  iconBgColor = "bg-[#14a99d]/10 dark:bg-[#38c9ba]/15",
  iconColor = "text-[#14a99d] dark:text-[#38c9ba]",
}: StatCardProps) {
  return (
    <div className="p-5 bg-white/80 dark:bg-[#111a17]/85 backdrop-blur-xl rounded-2xl border border-black/[0.06] dark:border-white/[0.08] shadow-lg shadow-black/5 dark:shadow-black/40 hover:border-[#14a99d]/30 transition-all duration-200">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#53615d] dark:text-[#94a8a2]">{title}</span>
        <div className={`w-10 h-10 rounded-xl ${iconBgColor} ${iconColor} flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-[#0b302c] dark:text-[#ecf3f0] tracking-tight">{value}</span>
        {trend && (
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
              trend.isPositive ? "text-[#14a99d] bg-[#14a99d]/10 dark:text-[#38c9ba] dark:bg-[#38c9ba]/15" : "text-rose-600 bg-rose-500/10"
            }`}
          >
            {trend.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3 text-rose-500" />}
            {trend.value}
          </span>
        )}
      </div>
      {subtitle && <p className="text-xs text-[#71817c] dark:text-[#94a8a2] mt-1.5 font-medium">{subtitle}</p>}
    </div>
  );
}
