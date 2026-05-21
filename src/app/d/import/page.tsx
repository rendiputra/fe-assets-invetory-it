"use client";

import { useCallback, useState } from "react";
import { Upload, Download, FileSpreadsheet, AlertCircle, CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useBulkImport } from "@/hooks/use-assets";

export default function ImportPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const bulkImport = useBulkImport();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
          droppedFile.type === "application/vnd.ms-excel") {
        setFile(droppedFile);
      }
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleImport = async () => {
    if (!file) return;

    try {
      await bulkImport.mutateAsync(file);
      setFile(null);
    } catch {
      // Error handled by API
    }
  };

  const downloadTemplate = () => {
    alert("Download template Excel");
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Import Aset</h1>
          <p className="text-muted-foreground">Import data aset dari file Excel</p>
        </div>
        <Button variant="outline" onClick={downloadTemplate}>
          <Download className="w-4 h-4 mr-2" />
          Download Template
        </Button>
      </div>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-100">
        <CardContent className="p-4">
          <h3 className="font-medium text-blue-900 mb-2">Petunjuk Import</h3>
          <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
            <li>Download template Excel terlebih dahulu</li>
            <li>Isi data aset sesuai kolom yang tersedia</li>
            <li>Kolom dengan tanda (*) wajib diisi</li>
            <li>Jangan mengubah struktur kolom template</li>
            <li>Simpan file dengan format .xlsx atau .xls</li>
            <li>Upload file yang sudah diisi</li>
          </ol>
        </CardContent>
      </Card>

      {/* Drop Zone */}
      <Card>
        <CardHeader>
          <CardTitle>Upload File</CardTitle>
          <CardDescription>Format yang didukung: .xlsx, .xls</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onDragEnter={handleDrag}
            onSubmit={(e) => e.preventDefault()}
            className={`relative transition-colors rounded-xl border-2 border-dashed p-8 text-center ${
              dragActive
                ? "border-primary bg-primary/5"
                : file
                ? "border-green-500 bg-green-50"
                : "border-muted-foreground/25 hover:border-primary"
            }`}
          >
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            {file ? (
              <div className="flex items-center justify-center gap-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <FileSpreadsheet className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-left">
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="p-4 bg-muted rounded-full mb-4">
                  <Upload className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-lg font-medium mb-1">
                  Drag & drop file Excel di sini
                </p>
                <p className="text-sm text-muted-foreground">
                  atau klik untuk pilih file
                </p>
              </div>
            )}
          </form>

          {bulkImport.isError && (
            <div className="mt-4 p-4 bg-destructive/10 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-destructive">Import Gagal</p>
                <p className="text-sm text-destructive/80">
                  Pastikan file sesuai dengan format template
                </p>
              </div>
            </div>
          )}

          {bulkImport.isSuccess && (
            <div className="mt-4 p-4 bg-green-50 rounded-lg flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-green-800">Import Berhasil</p>
                <p className="text-sm text-green-700">
                  Data aset berhasil diimport ke sistem
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-end mt-6">
            <Button
              onClick={handleImport}
              disabled={!file || bulkImport.isPending}
            >
              {bulkImport.isPending ? (
                "Mengimport..."
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Import Data
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Template Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Struktur Template</CardTitle>
          <CardDescription>Kolom yang harus diisi</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-2 px-3 text-left font-medium">Kolom</th>
                  <th className="py-2 px-3 text-left font-medium">Deskripsi</th>
                  <th className="py-2 px-3 text-left font-medium">Wajib</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b">
                  <td className="py-2 px-3 font-mono">asset_code</td>
                  <td className="py-2 px-3">Kode aset unik (contoh: AS-0001)</td>
                  <td className="py-2 px-3"><span className="text-destructive">*</span></td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-3 font-mono">name</td>
                  <td className="py-2 px-3">Nama aset</td>
                  <td className="py-2 px-3"><span className="text-destructive">*</span></td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-3 font-mono">category_id</td>
                  <td className="py-2 px-3">ID kategori (berdasarkan master data)</td>
                  <td className="py-2 px-3"><span className="text-destructive">*</span></td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-3 font-mono">status_id</td>
                  <td className="py-2 px-3">ID status (1=Aktif, 2=Rusak, 3=Dalam Perbaikan, 4=Dipinjam)</td>
                  <td className="py-2 px-3"><span className="text-destructive">*</span></td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-mono">ip_address</td>
                  <td className="py-2 px-3">Alamat IP perangkat</td>
                  <td className="py-2 px-3">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}