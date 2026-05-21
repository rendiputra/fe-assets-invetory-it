"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Edit,
  QrCode,
  MapPin,
  User,
  Tag,
  Calendar,
  Wifi,
  Monitor,
  Package,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/shared/status-badge";
import { useAsset } from "@/hooks/use-assets";

export default function AssetDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const { data: asset, isLoading, error } = useAsset(id);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-full" />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (error || !asset?.data) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/d/assets">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Link>
          </Button>
        </div>
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Gagal memuat data aset</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const assetData = asset.data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/d/assets">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{assetData.name}</h1>
              <StatusBadge status={assetData.status} size="lg" />
            </div>
            <p className="text-muted-foreground font-mono">{assetData.asset_code}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <QrCode className="w-4 h-4 mr-2" />
            Cetak QR
          </Button>
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informasi Aset</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Tag className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Kategori</p>
                    <p className="font-medium">{assetData.category?.name || "-"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Tanggal</p>
                    <p className="font-medium">{assetData.date || "-"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Lokasi</p>
                    <p className="font-medium">{assetData.location?.name || "-"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">PIC</p>
                    <p className="font-medium">{assetData.pic?.name || "-"}</p>
                  </div>
                </div>
              </div>

              {assetData.description && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Deskripsi</p>
                    <p className="text-sm">{assetData.description}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Technical Specs */}
          {(assetData.brand || assetData.model || assetData.serial_number || assetData.ip_address || assetData.mac_address) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Spesifikasi Teknis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {assetData.brand && (
                    <div className="flex items-start gap-3">
                      <Package className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Brand</p>
                        <p className="font-medium">{assetData.brand}</p>
                      </div>
                    </div>
                  )}
                  {assetData.model && (
                    <div className="flex items-start gap-3">
                      <Monitor className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Model</p>
                        <p className="font-medium">{assetData.model}</p>
                      </div>
                    </div>
                  )}
                  {assetData.serial_number && (
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Serial Number</p>
                        <p className="font-medium font-mono">{assetData.serial_number}</p>
                      </div>
                    </div>
                  )}
                  {assetData.ip_address && (
                    <div className="flex items-start gap-3">
                      <Wifi className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">IP Address</p>
                        <p className="font-medium font-mono">{assetData.ip_address}</p>
                      </div>
                    </div>
                  )}
                  {assetData.mac_address && (
                    <div className="flex items-start gap-3">
                      <Monitor className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">MAC Address</p>
                        <p className="font-medium font-mono">{assetData.mac_address}</p>
                      </div>
                    </div>
                  )}
                  {assetData.it_assets && (
                    <div className="flex items-start gap-3">
                      <Tag className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">ID IT Assets (Pusat)</p>
                        <p className="font-medium font-mono">{assetData.it_assets}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* QR Code Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">QR Code</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                <QrCode className="w-32 h-32 text-foreground" />
              </div>
            </CardContent>
            <CardContent className="pt-0">
              <Button variant="outline" className="w-full">
                <QrCode className="w-4 h-4 mr-2" />
                Cetak QR Code
              </Button>
            </CardContent>
          </Card>

          {/* Quick Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Info Tambahan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Dibuat</span>
                <span className="text-sm">{new Date(assetData.created_at).toLocaleDateString("id-ID")}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Diperbarui</span>
                <span className="text-sm">{new Date(assetData.updated_at).toLocaleDateString("id-ID")}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}