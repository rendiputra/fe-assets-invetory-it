"use client";

import { LogOut, Settings, Bell, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

export default function ProfilePage() {
  // Demo user data
  const user = {
    name: "Rendy Pratama",
    email: "rendy@company.co.id",
    role: "Network Engineer",
    nip: "12313",
  };

  return (
    <div className="p-4 space-y-6">
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center">
        <Avatar className="w-24 h-24 mb-4">
          <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
            {user.name.split(" ").map((n) => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <h1 className="text-xl font-bold">{user.name}</h1>
        <p className="text-sm text-muted-foreground">{user.email}</p>
        <span className="mt-2 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
          {user.role}
        </span>
      </div>

      {/* Profile Info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Informasi Profil</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">NIP</span>
            <span className="text-sm font-medium">{user.nip}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Email</span>
            <span className="text-sm font-medium">{user.email}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Role</span>
            <span className="text-sm font-medium">{user.role}</span>
          </div>
        </CardContent>
      </Card>

      {/* Settings */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Pengaturan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          <button className="w-full flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">Pengaturan Aplikasi</span>
            </div>
          </button>
          <button className="w-full flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">Notifikasi</span>
            </div>
          </button>
          <button className="w-full flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">Keamanan</span>
            </div>
          </button>
        </CardContent>
      </Card>

      {/* Logout */}
      <Button variant="outline" className="w-full text-destructive border-destructive hover:bg-destructive/10">
        <LogOut className="w-4 h-4 mr-2" />
        Keluar
      </Button>

      {/* App Version */}
      <p className="text-center text-xs text-muted-foreground">
        IT Asset Inventory v1.0.0
      </p>
    </div>
  );
}