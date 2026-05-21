"use client";

import { CheckCircle, AlertTriangle, Wrench, ArrowRightLeft, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { getStatusType, type StatusType } from "@/lib/constants";
import type { AssetStatus } from "@/types";

interface StatusBadgeProps {
  status: AssetStatus | { name: string; id?: number };
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  className?: string;
}

const statusIcons = {
  aktif: CheckCircle,
  rusak: AlertTriangle,
  perbaikan: Wrench,
  dipinjam: ArrowRightLeft,
};

const statusStyles: Record<StatusType, { bg: string; text: string; border: string }> = {
  aktif: {
    bg: "bg-green-100",
    text: "text-green-800",
    border: "border-green-200",
  },
  rusak: {
    bg: "bg-red-100",
    text: "text-red-800",
    border: "border-red-200",
  },
  perbaikan: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    border: "border-yellow-200",
  },
  dipinjam: {
    bg: "bg-blue-100",
    text: "text-blue-800",
    border: "border-blue-200",
  },
};

const sizeStyles = {
  sm: "px-2 py-0.5 text-xs gap-1",
  md: "px-2.5 py-0.5 text-xs gap-1",
  lg: "px-3 py-1 text-sm gap-1.5",
};

const iconSizes = {
  sm: "w-3 h-3",
  md: "w-3.5 h-3.5",
  lg: "w-4 h-4",
};

export function StatusBadge({
  status,
  size = "md",
  showIcon = true,
  className,
}: StatusBadgeProps) {
  const statusType = getStatusType(status.name);
  const Icon = statusIcons[statusType];
  const styles = statusStyles[statusType];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border font-medium",
        styles.bg,
        styles.text,
        styles.border,
        sizeStyles[size],
        className
      )}
    >
      {showIcon && <Icon className={cn(iconSizes[size], "shrink-0")} />}
      {status.name}
    </span>
  );
}

// Loading badge for optimistic updates
interface LoadingBadgeProps {
  className?: string;
}

export function LoadingBadge({ className }: LoadingBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 border-gray-200",
        className
      )}
    >
      <Loader2 className="w-3 h-3 animate-spin" />
      Memproses...
    </span>
  );
}