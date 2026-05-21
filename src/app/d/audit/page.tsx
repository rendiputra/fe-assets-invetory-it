"use client";

import { useState } from "react";
import { ClipboardList, CheckCircle, XCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocations } from "@/hooks/use-master-data";

export default function DesktopAuditPage() {
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const { data: locations, isLoading } = useLocations();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Audit / Stock Opname</h1>
          <p className="text-muted-foreground">
            Kelola dan lakukan audit aset secara berkala
          </p>
        </div>
      </div>

      {/* Location Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Pilih Lokasi untuk Audit</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <Skeleton className="h-10 w-full max-w-md" />
          ) : (
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-[300px]">
                <SelectValue placeholder="Pilih lokasi" />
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

          <div className="flex gap-3">
            <Button disabled={!selectedLocation}>
              <ClipboardList className="w-4 h-4 mr-2" />
              Mulai Audit
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Audits */}
      <Card>
        <CardHeader>
          <CardTitle>Riwayat Audit</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Server Room Lt.2</p>
                  <p className="text-sm text-muted-foreground">
                    25 Mei 2024 - 25 aset diverifikasi
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-green-600">25 Ditemukan</p>
                <p className="text-sm text-muted-foreground">0 Hilang</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-yellow-100 rounded-full">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium">Cabang Bandung</p>
                  <p className="text-sm text-muted-foreground">
                    20 Mei 2024 - 18 aset diverifikasi
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-yellow-600">17 Ditemukan</p>
                <p className="text-sm text-red-600">1 Hilang</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-red-100 rounded-full">
                  <XCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="font-medium">Kantor Pusat</p>
                  <p className="text-sm text-muted-foreground">
                    15 Mei 2024 - 50 aset diverifikasi
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-green-600">48 Ditemukan</p>
                <p className="text-sm text-red-600">2 Hilang</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Statistics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="text-3xl font-bold text-primary">3</div>
            <p className="text-sm text-muted-foreground">Total Audit</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-3xl font-bold text-green-600">90</div>
            <p className="text-sm text-muted-foreground">Aset Ditemukan</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-3xl font-bold text-red-600">3</div>
            <p className="text-sm text-muted-foreground">Aset Hilang</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}