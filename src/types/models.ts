// Location Types
export interface Location {
  id: number;
  name: string;
  parent_location_id?: number;
  parent?: Location;
  children?: Location[];
  description?: string;
}

// User Types
export interface User {
  id: number;
  nip?: number;
  username?: string;
  name: string;
  photo?: string;
  email: string;
  role?: string;
  email_verified_at?: string;
  created_at?: string;
  updated_at?: string;
}

// PIC (Person in Charge) Types
export interface PicAsset {
  id: number;
  nip: number;
  name: string;
  description?: string;
}

// Audit Types
export interface AuditAsset extends Omit<import("./asset").Asset, "location" | "pic"> {
  audit_status: "expected" | "found" | "missing" | "wrong_location";
  scanned_at?: string;
}

export interface AuditExpectedResponse {
  location: Location;
  assets: AuditAsset[];
  total_expected: number;
}

export interface AuditResultItem {
  asset_id: number;
  status: "found" | "missing";
  scanned_at?: string;
}

export interface SubmitAuditRequest {
  results: AuditResultItem[];
}

// Dashboard Types
export interface DashboardSummary {
  total_assets: number;
  assets_by_status: {
    status_id: number;
    status_name: string;
    count: number;
  }[];
  assets_by_category: {
    category_id: number;
    category_name: string;
    count: number;
  }[];
  recent_activity: {
    id: number;
    asset_code: string;
    asset_name: string;
    action: string;
    date: string;
    user: string;
  }[];
}