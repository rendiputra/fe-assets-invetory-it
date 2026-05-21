"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { X, Camera, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { StatusBadge } from "@/components/shared/status-badge";
import { ErrorState } from "@/components/shared";
import { useScanAsset, useMoveAsset, useUpdateAssetStatus } from "@/hooks/use-mobile-ops";
import { useLocations, usePics, useStatuses } from "@/hooks/use-master-data";
import type { Asset } from "@/types";

type ActionType = "move" | "damage" | null;

export default function ScanPage() {
  const [manualCode, setManualCode] = useState("");
  const [scannedAsset, setScannedAsset] = useState<Asset | null>(null);
  const [activeAction, setActiveAction] = useState<ActionType>(null);
  const [isScanning, setIsScanning] = useState(false);

  const router = useRouter();
  const { toast } = useToast();

  // API hooks
  const { data: scanResult, isLoading: isScanningAsset, error: scanError, refetch } = useScanAsset(manualCode);
  const moveMutation = useMoveAsset(scannedAsset?.id || 0);
  const statusMutation = useUpdateAssetStatus(scannedAsset?.id || 0);

  const { data: locations } = useLocations();
  const { data: pics } = usePics();
  const { data: statuses } = useStatuses();

  // Action form state
  const [moveForm, setMoveForm] = useState({ location_id: "", pic_id: "" });
  const [damageForm, setDamageForm] = useState({ description: "", photo: null as File | null });

  const handleScan = useCallback(() => {
    if (!manualCode.trim()) {
      toast({
        title: "Input Kosong",
        description: "Masukkan kode aset untuk discan",
        variant: "destructive",
      });
      return;
    }

    setIsScanning(true);
    refetch();
  }, [manualCode, refetch, toast]);

  const handleScanResult = useCallback((asset: Asset | null) => {
    setIsScanning(false);
    if (asset) {
      setScannedAsset(asset);
      toast({
        title: "Aset Ditemukan",
        description: `Asset ${asset.asset_code} berhasil ditemukan`,
      });
    }
  }, [toast]);

  // Handle scan result
  if (scanResult?.data && !scannedAsset) {
    handleScanResult(scanResult.data);
  }

  const handleMoveSubmit = async () => {
    if (!moveForm.location_id || !moveForm.pic_id) {
      toast({
        title: "Form Tidak Lengkap",
        description: "Pilih lokasi dan PIC baru",
        variant: "destructive",
      });
      return;
    }

    try {
      await moveMutation.mutateAsync({
        location_id: Number(moveForm.location_id),
        pic_id: Number(moveForm.pic_id),
      });

      toast({
        title: "Berhasil",
        description: "Aset berhasil dipindahkan",
      });

      setActiveAction(null);
      setMoveForm({ location_id: "", pic_id: "" });
      if (manualCode) refetch();
    } catch {
      toast({
        title: "Gagal",
        description: "Gagal memindahkan aset",
        variant: "destructive",
      });
    }
  };

  const handleDamageSubmit = async () => {
    const rusakStatus = statuses?.data?.find((s) => s.name.toLowerCase().includes("rusak"));

    if (!rusakStatus) {
      toast({
        title: "Status Tidak Ditemukan",
        description: "Status 'Rusak' tidak ditemukan",
        variant: "destructive",
      });
      return;
    }

    try {
      await statusMutation.mutateAsync({
        status_id: rusakStatus.id,
        description: damageForm.description,
        photos: damageForm.photo ? [damageForm.photo] : undefined,
      });

      toast({
        title: "Berhasil",
        description: "Laporan kerusakan berhasil dikirim",
      });

      setActiveAction(null);
      setDamageForm({ description: "", photo: null });
      if (manualCode) refetch();
    } catch {
      toast({
        title: "Gagal",
        description: "Gagal mengirim laporan",
        variant: "destructive",
      });
    }
  };

  const clearScan = () => {
    setScannedAsset(null);
    setManualCode("");
    setActiveAction(null);
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Scan QR Code</h1>
        <Button variant="ghost" size="icon" onClick={() => router.push("/m")}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Input Manual */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Input Kode Aset</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="AS-0001"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value.toUpperCase())}
              className="font-mono"
              onKeyDown={(e) => e.key === "Enter" && handleScan()}
            />
            <Button onClick={handleScan} disabled={isScanning || isScanningAsset}>
              {isScanning || isScanningAsset ? "Scanning..." : "Scan"}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Tekan Enter atau klik Scan untuk mencari aset
          </p>
        </CardContent>
      </Card>

      {/* Error State */}
      {scanError && (
        <ErrorState
          title="Aset Tidak Ditemukan"
          message="Kode aset tidak valid atau tidak ada dalam sistem"
          onRetry={handleScan}
        />
      )}

      {/* Scanned Asset */}
      {scannedAsset && (
        <Card className="border-primary">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-mono text-muted-foreground">{scannedAsset.asset_code}</p>
                <CardTitle className="text-lg">{scannedAsset.name}</CardTitle>
              </div>
              <StatusBadge status={scannedAsset.status} size="lg" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Asset Info */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Kategori</p>
                <p className="font-medium">{scannedAsset.category?.name || "-"}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Lokasi</p>
                <p className="font-medium">{scannedAsset.location?.name || "-"}</p>
              </div>
              <div>
                <p className="text-muted-foreground">PIC</p>
                <p className="font-medium">{scannedAsset.pic?.name || "-"}</p>
              </div>
              {scannedAsset.ip_address && (
                <div>
                  <p className="text-muted-foreground">IP Address</p>
                  <p className="font-medium font-mono">{scannedAsset.ip_address}</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Button
                variant="outline"
                className="h-14 flex-col gap-1"
                onClick={() => setActiveAction("move")}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <span className="text-xs">Pindah</span>
              </Button>
              <Button
                variant="outline"
                className="h-14 flex-col gap-1 border-red-200 text-red-600 hover:bg-red-50"
                onClick={() => setActiveAction("damage")}
              >
                <AlertCircle className="w-5 h-5" />
                <span className="text-xs">Lapor Rusak</span>
              </Button>
            </div>

            {/* View Details Link */}
            <Button variant="ghost" className="w-full" asChild>
              <a href={`/m/assets/${scannedAsset.id}`}>Lihat Detail Aset</a>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Move Sheet */}
      <Sheet open={activeAction === "move"} onOpenChange={(open) => !open && setActiveAction(null)}>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Pindahkan Aset</SheetTitle>
            <SheetDescription>
              Pilih lokasi dan PIC baru untuk aset {scannedAsset?.asset_code}
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Lokasi Baru</Label>
              <Select
                value={moveForm.location_id}
                onValueChange={(value) => setMoveForm({ ...moveForm, location_id: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih lokasi" />
                </SelectTrigger>
                <SelectContent>
                  {locations?.data?.map((loc) => (
                    <SelectItem key={loc.id} value={String(loc.id)}>
                      {loc.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>PIC Baru</Label>
              <Select
                value={moveForm.pic_id}
                onValueChange={(value) => setMoveForm({ ...moveForm, pic_id: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih PIC" />
                </SelectTrigger>
                <SelectContent>
                  {pics?.data?.map((pic) => (
                    <SelectItem key={pic.id} value={String(pic.id)}>
                      {pic.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <SheetFooter>
            <Button variant="outline" onClick={() => setActiveAction(null)}>
              Batal
            </Button>
            <Button onClick={handleMoveSubmit} disabled={moveMutation.isPending}>
              {moveMutation.isPending ? "Memproses..." : "Simpan"}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Damage Report Sheet */}
      <Sheet open={activeAction === "damage"} onOpenChange={(open) => !open && setActiveAction(null)}>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Lapor Kerusakan</SheetTitle>
            <SheetDescription>
              Laporkan kerusakan untuk aset {scannedAsset?.asset_code}
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Deskripsi Kerusakan</Label>
              <Textarea
                placeholder="Jelaskan kerusakan yang ditemukan..."
                value={damageForm.description}
                onChange={(e) => setDamageForm({ ...damageForm, description: e.target.value })}
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label>Foto Bukti (Opsional)</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center">
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  id="damage-photo"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setDamageForm({ ...damageForm, photo: file });
                    }
                  }}
                />
                <label htmlFor="damage-photo" className="cursor-pointer">
                  {damageForm.photo ? (
                    <p className="text-sm text-primary font-medium">{damageForm.photo.name}</p>
                  ) : (
                    <>
                      <Camera className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">Ambil atau pilih foto</p>
                    </>
                  )}
                </label>
              </div>
            </div>
          </div>
          <SheetFooter>
            <Button variant="outline" onClick={() => setActiveAction(null)}>
              Batal
            </Button>
            <Button variant="destructive" onClick={handleDamageSubmit} disabled={statusMutation.isPending}>
              {statusMutation.isPending ? "Memproses..." : "Lapor Rusak"}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}