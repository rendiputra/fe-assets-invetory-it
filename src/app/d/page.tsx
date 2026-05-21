"use client";

import { Package, CheckCircle, AlertTriangle, Wrench, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardSummary } from "@/hooks/use-dashboard";

export default function DesktopDashboardPage() {
  const { data, isLoading } = useDashboardSummary();

  // Demo data when API is not available
  const demoData = {
    total_assets: 156,
    assets_by_status: [
      { status_id: 1, status_name: "Aktif", count: 120 },
      { status_id: 2, status_name: "Rusak", count: 8 },
      { status_id: 3, status_name: "Dalam Perbaikan", count: 12 },
      { status_id: 4, status_name: "Dipinjam", count: 16 },
    ],
    assets_by_category: [
      { category_id: 1, category_name: "Switch", count: 25 },
      { category_id: 2, category_name: "Router", count: 15 },
      { category_id: 3, category_name: "Access Point", count: 32 },
      { category_id: 4, category_name: "Laptop", count: 45 },
      { category_id: 5, category_name: "Server", count: 18 },
      { category_id: 6, category_name: "Printer", count: 12 },
      { category_id: 7, category_name: "Monitor", count: 9 },
    ],
    recent_activity: [
      {
        id: 1,
        asset_name: "Switch Cisco Catalyst 9300",
        asset_code: "AS-0001",
        action: "Diperbarui",
        date: "2024-05-20 10:30",
        user: "Rendy Pratama",
      },
      {
        id: 2,
        asset_name: "Access Point Aruba 515",
        asset_code: "AS-0012",
        action: "Dipindahkan",
        date: "2024-05-20 09:15",
        user: "Aditya Nugraha",
      },
      {
        id: 3,
        asset_name: "Laptop Dell XPS 15",
        asset_code: "AS-0045",
        action: "Status diubah ke Rusak",
        date: "2024-05-19 16:45",
        user: "Budi Santoso",
      },
    ],
  };

  const displayData = data?.data || demoData;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Selamat datang di sistem inventory aset IT</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/d/import">Import Excel</Link>
          </Button>
          <Button asChild>
            <Link href="/d/assets/new">
              <Package className="w-4 h-4 mr-2" />
              Tambah Aset
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Aset</p>
                <p className="text-3xl font-bold mt-1">
                  {isLoading ? <Skeleton className="h-10 w-16 bg-white/20" /> : displayData.total_assets}
                </p>
              </div>
              <div className="p-3 bg-white/20 rounded-xl">
                <Package className="w-8 h-8" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Aktif</p>
                <p className="text-3xl font-bold mt-1">
                  {isLoading ? (
                    <Skeleton className="h-10 w-16 bg-white/20" />
                  ) : (
                    displayData.assets_by_status.find((s) => s.status_id === 1)?.count || 0
                  )}
                </p>
              </div>
              <div className="p-3 bg-white/20 rounded-xl">
                <CheckCircle className="w-8 h-8" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm">Dalam Perbaikan</p>
                <p className="text-3xl font-bold mt-1">
                  {isLoading ? (
                    <Skeleton className="h-10 w-16 bg-white/20" />
                  ) : (
                    displayData.assets_by_status.find((s) => s.status_id === 3)?.count || 0
                  )}
                </p>
              </div>
              <div className="p-3 bg-white/20 rounded-xl">
                <Wrench className="w-8 h-8" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">Rusak</p>
                <p className="text-3xl font-bold mt-1">
                  {isLoading ? (
                    <Skeleton className="h-10 w-16 bg-white/20" />
                  ) : (
                    displayData.assets_by_status.find((s) => s.status_id === 2)?.count || 0
                  )}
                </p>
              </div>
              <div className="p-3 bg-white/20 rounded-xl">
                <AlertTriangle className="w-8 h-8" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Status Breakdown */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Status Aset</CardTitle>
            <TrendingUp className="w-5 h-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                <>
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center gap-4">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-2 flex-1" />
                      <Skeleton className="h-4 w-8" />
                    </div>
                  ))}
                </>
              ) : (
                displayData.assets_by_status.map((status) => {
                  const percentage = (status.count / displayData.total_assets) * 100;
                  return (
                    <div key={status.status_id} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{status.status_name}</span>
                        <span className="font-medium">{status.count} ({percentage.toFixed(0)}%)</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Kategori</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {isLoading ? (
                <>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center justify-between">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-8" />
                    </div>
                  ))}
                </>
              ) : (
                displayData.assets_by_category.slice(0, 6).map((category) => (
                  <div key={category.category_id} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{category.category_name}</span>
                    <span className="font-semibold text-sm">{category.count}</span>
                  </div>
                ))
              )}
            </div>
            <Button variant="ghost" className="w-full mt-4" asChild>
              <Link href="/d/assets">
                Lihat Semua
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Aktivitas Terbaru</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/d/assets">Lihat Semua</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Kode</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Aset</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Aksi</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">User</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {displayData.recent_activity.map((activity) => (
                  <tr key={activity.id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-4 font-mono text-sm">{activity.asset_code}</td>
                    <td className="py-3 px-4 text-sm">{activity.asset_name}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{activity.action}</td>
                    <td className="py-3 px-4 text-sm">{activity.user}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{activity.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}