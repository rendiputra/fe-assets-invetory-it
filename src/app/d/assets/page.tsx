"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search, Download, Upload, MoreHorizontal, Eye, Edit, Trash2, QrCode as QrCodeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/shared/status-badge";
import { useAssets } from "@/hooks/use-assets";
import { useCategories, useStatuses, useLocations } from "@/hooks/use-master-data";
import type { Asset } from "@/types";

export default function AssetListPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [locationFilter, setLocationFilter] = useState<string>("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const { data: assets, isLoading } = useAssets({
    search: search || undefined,
    category_id: categoryFilter ? Number(categoryFilter) : undefined,
    status_id: statusFilter ? Number(statusFilter) : undefined,
    location_id: locationFilter ? Number(locationFilter) : undefined,
  });

  const { data: categories } = useCategories();
  const { data: statuses } = useStatuses();
  const { data: locations } = useLocations();

  const toggleSelectAll = () => {
    if (selectedIds.length === (assets?.data?.data?.length || 0)) {
      setSelectedIds([]);
    } else {
      setSelectedIds(assets?.data?.data?.map((a: Asset) => a.id) || []);
    }
  };

  const toggleSelect = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Daftar Aset</h1>
          <p className="text-muted-foreground">
            {assets?.data?.meta?.total || 0} aset terdaftar
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/d/import">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Link>
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button asChild>
            <Link href="/d/assets/new">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Aset
            </Link>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari kode atau nama aset..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Semua Kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Semua Kategori</SelectItem>
                {categories?.data?.map((cat) => (
                  <SelectItem key={cat.id} value={String(cat.id)}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Semua Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Semua Status</SelectItem>
                {statuses?.data?.map((status) => (
                  <SelectItem key={status.id} value={String(status.id)}>
                    {status.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Semua Lokasi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Semua Lokasi</SelectItem>
                {locations?.data?.map((loc) => (
                  <SelectItem key={loc.id} value={String(loc.id)}>
                    {loc.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {(search || categoryFilter || statusFilter || locationFilter) && (
              <Button
                variant="ghost"
                onClick={() => {
                  setSearch("");
                  setCategoryFilter("");
                  setStatusFilter("");
                  setLocationFilter("");
                }}
              >
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-4 p-4 bg-primary text-primary-foreground rounded-lg">
          <span className="font-medium">{selectedIds.length} dipilih</span>
          <div className="flex gap-2 ml-auto">
            <Button variant="secondary" size="sm">
              <QrCodeIcon className="w-4 h-4 mr-2" />
              Cetak QR
            </Button>
            <Button variant="secondary" size="sm">
              Ubah Status
            </Button>
            <Button variant="destructive" size="sm">
              <Trash2 className="w-4 h-4 mr-2" />
              Hapus
            </Button>
          </div>
        </div>
      )}

      {/* Asset Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="py-3 px-4 text-left w-12">
                    <Checkbox
                      checked={selectedIds.length === (assets?.data?.data?.length || 0) && (assets?.data?.data?.length || 0) > 0}
                      onCheckedChange={toggleSelectAll}
                    />
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Kode</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Nama Aset</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Kategori</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Lokasi</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">PIC</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">IP Address</th>
                  <th className="py-3 px-4 text-right text-sm font-medium text-muted-foreground">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i} className="border-t">
                        <td className="py-3 px-4"><Skeleton className="h-4 w-4" /></td>
                        <td className="py-3 px-4"><Skeleton className="h-4 w-20" /></td>
                        <td className="py-3 px-4"><Skeleton className="h-4 w-40" /></td>
                        <td className="py-3 px-4"><Skeleton className="h-4 w-24" /></td>
                        <td className="py-3 px-4"><Skeleton className="h-4 w-32" /></td>
                        <td className="py-3 px-4"><Skeleton className="h-4 w-28" /></td>
                        <td className="py-3 px-4"><Skeleton className="h-6 w-16" /></td>
                        <td className="py-3 px-4"><Skeleton className="h-4 w-24" /></td>
                        <td className="py-3 px-4"><Skeleton className="h-8 w-8" /></td>
                      </tr>
                    ))}
                  </>
                ) : assets?.data?.data?.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-12 text-center text-muted-foreground">
                      Tidak ada aset yang ditemukan
                    </td>
                  </tr>
                ) : (
                  assets?.data?.data?.map((asset: Asset) => (
                    <tr key={asset.id} className="border-t hover:bg-muted/50">
                      <td className="py-3 px-4">
                        <Checkbox
                          checked={selectedIds.includes(asset.id)}
                          onCheckedChange={() => toggleSelect(asset.id)}
                        />
                      </td>
                      <td className="py-3 px-4 font-mono text-sm">{asset.asset_code}</td>
                      <td className="py-3 px-4 text-sm font-medium">{asset.name}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{asset.category?.name || "-"}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{asset.location?.name || "-"}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{asset.pic?.name || "-"}</td>
                      <td className="py-3 px-4">
                        <StatusBadge status={asset.status} size="sm" />
                      </td>
                      <td className="py-3 px-4 font-mono text-sm text-muted-foreground">
                        {asset.ip_address || "-"}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/d/assets/${asset.id}`}>
                                <Eye className="w-4 h-4 mr-2" />
                                Lihat Detail
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <QrCodeIcon className="w-4 h-4 mr-2" />
                              Cetak QR
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Hapus
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {assets?.data?.meta && (
            <div className="flex items-center justify-between p-4 border-t">
              <p className="text-sm text-muted-foreground">
                Menampilkan {(assets.data.meta.current_page - 1) * assets.data.meta.per_page + 1} -{" "}
                {Math.min(assets.data.meta.current_page * assets.data.meta.per_page, assets.data.meta.total)} dari{" "}
                {assets.data.meta.total}
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled={assets.data.meta.current_page === 1}>
                  Previous
                </Button>
                <Button variant="outline" size="sm" disabled={assets.data.meta.current_page === assets.data.meta.last_page}>
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}