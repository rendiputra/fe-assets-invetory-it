"use client";

import { LucideIcon, PackageOpen, SearchX, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type EmptyStateType = "no-data" | "no-results" | "error" | "custom";

interface EmptyStateProps {
  type?: EmptyStateType;
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const defaultConfigs: Record<EmptyStateType, { icon: LucideIcon; iconClassName: string }> = {
  "no-data": {
    icon: PackageOpen,
    iconClassName: "w-12 h-12 text-muted-foreground",
  },
  "no-results": {
    icon: SearchX,
    iconClassName: "w-12 h-12 text-muted-foreground",
  },
  error: {
    icon: AlertCircle,
    iconClassName: "w-12 h-12 text-destructive",
  },
  custom: {
    icon: PackageOpen,
    iconClassName: "w-12 h-12 text-muted-foreground",
  },
};

export function EmptyState({
  type = "no-data",
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const config = defaultConfigs[type];
  const FinalIcon = Icon || config.icon;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-12 px-4 text-center",
        className
      )}
    >
      <div className="rounded-full bg-muted p-4 mb-4">
        <FinalIcon className={cn(config.iconClassName)} />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-sm mb-4">
          {description}
        </p>
      )}
      {action && (
        <Button onClick={action.onClick} className="mt-2">
          {action.label}
        </Button>
      )}
    </div>
  );
}