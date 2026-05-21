// Status configuration
export const STATUS_CONFIG = {
  aktif: {
    label: "Aktif",
    color: "green",
    bgClass: "bg-green-100",
    textClass: "text-green-800",
    borderClass: "border-green-200",
  },
  rusak: {
    label: "Rusak",
    color: "red",
    bgClass: "bg-red-100",
    textClass: "text-red-800",
    borderClass: "border-red-200",
  },
  perbaikan: {
    label: "Dalam Perbaikan",
    color: "yellow",
    bgClass: "bg-yellow-100",
    textClass: "text-yellow-800",
    borderClass: "border-yellow-200",
  },
  dipinjam: {
    label: "Dipinjam",
    color: "blue",
    bgClass: "bg-blue-100",
    textClass: "text-blue-800",
    borderClass: "border-blue-200",
  },
} as const;

export type StatusType = keyof typeof STATUS_CONFIG;

// Get status type from status name or id
export function getStatusType(statusName: string): StatusType {
  const normalized = statusName.toLowerCase().replace(/\s+/g, "-");
  if (normalized.includes("rusak")) return "rusak";
  if (normalized.includes("perbaikan")) return "perbaikan";
  if (normalized.includes("pinjam")) return "dipinjam";
  return "aktif";
}

// Log type labels
export const LOG_TYPE_CONFIG = {
  transfer: { label: "Transfer", icon: "ArrowRightLeft" },
  status_change: { label: "Ubah Status", icon: "RefreshCw" },
  audit: { label: "Audit", icon: "ClipboardCheck" },
  repair: { label: "Perbaikan", icon: "Wrench" },
  create: { label: "Dibuat", icon: "Plus" },
  update: { label: "Diupdate", icon: "Edit" },
} as const;

// API endpoints
export const API_ENDPOINTS = {
  login: "/login",
  logout: "/logout",
  register: "/register",
  user: "/user",
  assets: "/assets",
  categories: "/assets/categories",
  statuses: "/assets/statuses",
  locations: "/assets/locations",
  pics: "/assets/master/pics",
  scan: (code: string) => `/assets/scan/${code}`,
  move: (id: number) => `/assets/${id}/move`,
  updateStatus: (id: number) => `/assets/${id}/status`,
  logs: (id: number) => `/assets/${id}/logs`,
  attachments: (id: number) => `/assets/${id}/attachments`,
  deleteAttachment: (attachmentId: number) => `/assets/attachments/${attachmentId}`,
  auditExpected: (locationId: number) => `/assets/audit/locations/${locationId}/expected`,
  auditSubmit: (locationId: number) => `/assets/audit/locations/${locationId}/submit`,
  dashboard: "/assets/dashboard/summary",
} as const;

// Breakpoints
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

// Is mobile check
export function isMobile(): boolean {
  if (typeof window === "undefined") return false;
  return window.innerWidth < BREAKPOINTS.lg;
}

// Debounce function
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}