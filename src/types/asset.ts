import type { Location, User } from "./models";

// Asset Types
export interface Asset {
  id: number;
  asset_code: string;
  name: string;
  category_id: number;
  category?: AssetCategory;
  brand?: string;
  model?: string;
  serial_number?: string;
  mac_address?: string;
  it_assets?: string;
  date?: string;
  location_id?: number;
  location?: Location;
  pic_id?: number;
  pic?: User;
  status_id: number;
  status: AssetStatus;
  description?: string;
  ip_address?: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

export interface AssetCategory {
  id: number;
  name: string;
  description?: string;
}

export interface AssetStatus {
  id: number;
  name: string;
  slug?: string;
}

export interface AssetLog {
  id: number;
  asset_id: number;
  log_type: "transfer" | "status_change" | "audit" | "repair" | "create" | "update";
  description?: string;
  from_location_id?: number;
  from_location?: Location;
  to_location_id?: number;
  to_location?: Location;
  from_pic_id?: number;
  from_pic?: User;
  to_pic_id?: number;
  to_pic?: User;
  from_status_id?: number;
  from_status?: AssetStatus;
  to_status_id?: number;
  to_status?: AssetStatus;
  date: string;
  created_at: string;
  created_by?: number;
  creator?: User;
}

export interface AssetAttachment {
  id: number;
  assets_id: number;
  uploaded_by?: number;
  uploader?: User;
  file_name: string;
  file_path: string;
  file_type: string;
  uploaded_at: string;
}

// Create/Update types
export interface CreateAssetRequest {
  asset_code: string;
  name: string;
  category_id: number;
  brand?: string;
  model?: string;
  serial_number?: string;
  mac_address?: string;
  it_assets?: string;
  date?: string;
  location_id?: number;
  pic_id?: number;
  status_id: number;
  description?: string;
  ip_address?: string;
}

export interface UpdateAssetRequest extends Partial<CreateAssetRequest> {}

// Mobile operation types
export interface MoveAssetRequest {
  location_id: number;
  pic_id: number;
  description?: string;
}

export interface UpdateStatusRequest {
  status_id: number;
  description?: string;
  photos?: File[];
}

// Form types for select components
export interface SelectOption {
  value: number | string;
  label: string;
}