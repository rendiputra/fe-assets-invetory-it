"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, XCircle, Clock, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocations } from "@/hooks/use-master-data";

export default function AuditPage() {
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const router = useRouter();
  const { data: locations, isLoading } = useLocations();

  const handleStartAudit = () => {
    if (selectedLocation) {
      router.push(`/audit/${selectedLocation}`);
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold">Audit / Stock Opname</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Pilih lokasi untuk memulai audit aset
        </p>
      </div>

      {/* Location Selection */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Pilih Lokasi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <Skeleton className="h-10 w-full" />
          ) : (
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih lokasi audit" />
              </SelectTrigger>
              <SelectContent>
                {locations?.data?.map((location) => (
                  <SelectItem key={location.id} value={String(location.id)}>
                    {location.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <Button
            className="w-full"
            disabled={!selectedLocation}
            onClick={handleStartAudit}
          >
            Mulai Audit
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Recent Audits (Placeholder) */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Audit Terbaru</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-full">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Server Room Lt.2</p>
                <p className="text-xs text-muted-foreground">15 Mei 2024 - 25 aset</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-full">
                <Clock className="w-4 h-4 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Cabang Bandung</p>
                <p className="text-xs text-muted-foreground">10 Mei 2024 - 18 aset</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-full">
                <XCircle className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Kantor Pusat</p>
                <p className="text-xs text-muted-foreground">1 Mei 2024 - 50 aset</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-100">
        <CardContent className="p-4">
          <h3 className="font-medium text-blue-900 mb-2">Cara Melakukan Audit</h3>
          <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
            <li>Pilih lokasi yang akan di-audit</li>
            <li>Sistem akan menampilkan daftar aset yang seharusnya ada</li>
            <li>Scan QR code aset satu per satu</li>
            <li>Aset yang discan akan ditandai hijau</li>
            <li>Aset yang tidak discan akan dianggap hilang</li>
            <li>Review hasil dan submit audit</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}