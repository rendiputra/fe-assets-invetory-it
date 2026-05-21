"use client";

import { QrCode, ChevronRight, TrendingUp, Package, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardSummary } from "@/hooks/use-dashboard";

export default function MobileHomePage() {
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
    ],
  };

  const displayData = data?.data || demoData;

  return (
    <div className="p-4 space-y-6">
      {/* Quick Action */}
      <Link href="/m/scan">
        <Button className="w-full h-20 text-lg gap-3 shadow-lg">
          <QrCode className="w-8 h-8" />
          <span className="font-semibold">Scan QR Code</span>
        </Button>
      </Link>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-900">
                  {isLoading ? <Skeleton className="h-8 w-16" /> : displayData.total_assets}
                </p>
                <p className="text-xs text-blue-600">Total Aset</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-900">
                  {isLoading ? (
                    <Skeleton className="h-8 w-16" />
                  ) : (
                    displayData.assets_by_status.find((s) => s.status_id === 1)?.count || 0
                  )}
                </p>
                <p className="text-xs text-green-600">Aktif</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Breakdown */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Status Aset
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading ? (
            <>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-12" />
                </div>
              ))}
            </>
          ) : (
            displayData.assets_by_status.map((status) => (
              <div key={status.status_id} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{status.status_name}</span>
                <span className="font-semibold">{status.count}</span>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader className="pb-3">
          <Link href="/assets" className="flex items-center justify-between">
            <CardTitle className="text-base">Kategori Aset</CardTitle>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Link>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading ? (
            <>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-8" />
                </div>
              ))}
            </>
          ) : (
            displayData.assets_by_category.map((category) => (
              <div key={category.category_id} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{category.category_name}</span>
                <span className="font-semibold">{category.count}</span>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}