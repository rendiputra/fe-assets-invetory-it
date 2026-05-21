"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import { useCreateAsset } from "@/hooks/use-assets";
import { useCategories, useStatuses, useLocations, usePics } from "@/hooks/use-master-data";

export default function NewAssetPage() {
  const router = useRouter();
  const { toast } = useToast();
  const createAsset = useCreateAsset();

  const { data: categories, isLoading: loadingCategories } = useCategories();
  const { data: statuses, isLoading: loadingStatuses } = useStatuses();
  const { data: locations, isLoading: loadingLocations } = useLocations();
  const { data: pics, isLoading: loadingPics } = usePics();

  const [formData, setFormData] = useState({
    asset_code: "",
    name: "",
    category_id: "",
    brand: "",
    model: "",
    serial_number: "",
    mac_address: "",
    it_assets: "",
    date: "",
    location_id: "",
    pic_id: "",
    status_id: "",
    description: "",
    ip_address: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.asset_code.trim()) {
      newErrors.asset_code = "Kode aset wajib diisi";
    }
    if (!formData.name.trim()) {
      newErrors.name = "Nama aset wajib diisi";
    }
    if (!formData.category_id) {
      newErrors.category_id = "Kategori wajib dipilih";
    }
    if (!formData.status_id) {
      newErrors.status_id = "Status wajib dipilih";
    }
    if (!formData.location_id) {
      newErrors.location_id = "Lokasi wajib dipilih";
    }
    if (!formData.pic_id) {
      newErrors.pic_id = "PIC wajib dipilih";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      toast({
        title: "Validasi Gagal",
        description: "Mohon perbaiki kesalahan pada form",
        variant: "destructive",
      });
      return;
    }

    try {
      await createAsset.mutateAsync({
        asset_code: formData.asset_code,
        name: formData.name,
        category_id: Number(formData.category_id),
        status_id: Number(formData.status_id),
        location_id: formData.location_id ? Number(formData.location_id) : undefined,
        pic_id: formData.pic_id ? Number(formData.pic_id) : undefined,
        brand: formData.brand || undefined,
        model: formData.model || undefined,
        serial_number: formData.serial_number || undefined,
        mac_address: formData.mac_address || undefined,
        it_assets: formData.it_assets || undefined,
        date: formData.date || undefined,
        description: formData.description || undefined,
        ip_address: formData.ip_address || undefined,
      });

      toast({
        title: "Berhasil",
        description: "Aset berhasil ditambahkan",
      });

      router.push("/d/assets");
    } catch {
      toast({
        title: "Gagal",
        description: "Gagal menambahkan aset",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" asChild>
          <Link href="/d/assets">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Tambah Aset Baru</h1>
          <p className="text-muted-foreground">Masukkan informasi aset baru</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Informasi Dasar</CardTitle>
            <CardDescription>Informasi utama aset</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="asset_code">
                  Kode Aset <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="asset_code"
                  placeholder="AS-0001"
                  value={formData.asset_code}
                  onChange={(e) => handleChange("asset_code", e.target.value.toUpperCase())}
                  className={errors.asset_code ? "border-destructive" : ""}
                />
                {errors.asset_code && (
                  <p className="text-xs text-destructive">{errors.asset_code}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="it_assets">ID IT Assets (Pusat)</Label>
                <Input
                  id="it_assets"
                  placeholder="IT-12345"
                  value={formData.it_assets}
                  onChange={(e) => handleChange("it_assets", e.target.value)}
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="name">
                  Nama Aset <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Switch Cisco Catalyst 9300"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && (
                  <p className="text-xs text-destructive">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="category_id">
                  Kategori <span className="text-destructive">*</span>
                </Label>
                {loadingCategories ? (
                  <Skeleton className="h-10 w-full" />
                ) : (
                  <Select
                    value={formData.category_id}
                    onValueChange={(value) => handleChange("category_id", value)}
                  >
                    <SelectTrigger className={errors.category_id ? "border-destructive" : ""}>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories?.data?.map((cat) => (
                        <SelectItem key={cat.id} value={String(cat.id)}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {errors.category_id && (
                  <p className="text-xs text-destructive">{errors.category_id}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="status_id">
                  Status <span className="text-destructive">*</span>
                </Label>
                {loadingStatuses ? (
                  <Skeleton className="h-10 w-full" />
                ) : (
                  <Select
                    value={formData.status_id}
                    onValueChange={(value) => handleChange("status_id", value)}
                  >
                    <SelectTrigger className={errors.status_id ? "border-destructive" : ""}>
                      <SelectValue placeholder="Pilih status" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses?.data?.map((status) => (
                        <SelectItem key={status.id} value={String(status.id)}>
                          {status.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {errors.status_id && (
                  <p className="text-xs text-destructive">{errors.status_id}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="location_id">Lokasi</Label>
                {loadingLocations ? (
                  <Skeleton className="h-10 w-full" />
                ) : (
                  <Select
                    value={formData.location_id}
                    onValueChange={(value) => handleChange("location_id", value)}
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
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="pic_id">PIC</Label>
                {loadingPics ? (
                  <Skeleton className="h-10 w-full" />
                ) : (
                  <Select
                    value={formData.pic_id}
                    onValueChange={(value) => handleChange("pic_id", value)}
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
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Tanggal</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange("date", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technical Specs */}
        <Card>
          <CardHeader>
            <CardTitle>Spesifikasi Teknis</CardTitle>
            <CardDescription>Detail teknis aset (opsional)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Input
                  id="brand"
                  placeholder="Cisco"
                  value={formData.brand}
                  onChange={(e) => handleChange("brand", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  placeholder="Catalyst 9300"
                  value={formData.model}
                  onChange={(e) => handleChange("model", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="serial_number">Serial Number</Label>
                <Input
                  id="serial_number"
                  placeholder="SN123456789"
                  value={formData.serial_number}
                  onChange={(e) => handleChange("serial_number", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mac_address">MAC Address</Label>
                <Input
                  id="mac_address"
                  placeholder="00:00:00:00:00:00"
                  value={formData.mac_address}
                  onChange={(e) => handleChange("mac_address", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ip_address">IP Address</Label>
                <Input
                  id="ip_address"
                  placeholder="192.168.1.1"
                  value={formData.ip_address}
                  onChange={(e) => handleChange("ip_address", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card>
          <CardHeader>
            <CardTitle>Deskripsi</CardTitle>
            <CardDescription>Deskripsi tambahan (opsional)</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Masukkan deskripsi aset..."
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <Button variant="outline" type="button" asChild>
            <Link href="/d/assets">Batal</Link>
          </Button>
          <Button type="submit" disabled={createAsset.isPending}>
            {createAsset.isPending ? (
              "Menyimpan..."
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Simpan Aset
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}