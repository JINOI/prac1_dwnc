"use client";

import { useEffect, useState } from "react";
import {
  Package,
  PackageCheck,
  PackageMinus,
  Wrench,
  TrendingUp,
  Ticket,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getDashboardStats } from "@/lib/supabase-queries";
import type { DashboardStats } from "@/lib/types";

export function StatCards() {
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
    totalAssets: 0,
    inUseAssets: 0,
    availableAssets: 0,
    maintenanceAssets: 0,
    totalValue: 0,
    monthlyChange: 0,
    openTickets: 0,
    expiringLicenses: 0,
  });

  useEffect(() => {
    async function fetchStats() {
      const stats = await getDashboardStats();
      setDashboardStats(stats);
    }
    fetchStats();
  }, []);

  const stats = [
    {
      title: "전체 자산",
      value: dashboardStats.totalAssets,
      suffix: "건",
      icon: Package,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "사용중",
      value: dashboardStats.inUseAssets,
      suffix: "건",
      icon: PackageCheck,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "대기",
      value: dashboardStats.availableAssets,
      suffix: "건",
      icon: PackageMinus,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      title: "수리중",
      value: dashboardStats.maintenanceAssets,
      suffix: "건",
      icon: Wrench,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ];

  const secondaryStats = [
    {
      title: "총 자산 가치",
      value: new Intl.NumberFormat("ko-KR").format(dashboardStats.totalValue),
      suffix: "원",
      change: `+${dashboardStats.monthlyChange}%`,
      changeType: "positive" as const,
      icon: TrendingUp,
    },
    {
      title: "미처리 티켓",
      value: dashboardStats.openTickets,
      suffix: "건",
      icon: Ticket,
      urgent: true,
    },
    {
      title: "만료 예정 라이선스",
      value: dashboardStats.expiringLicenses,
      suffix: "건",
      description: "30일 이내",
      icon: AlertTriangle,
      urgent: true,
    },
  ];
  return (
    <div className="space-y-4">
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">
                    {stat.value}
                    <span className="text-sm font-normal text-muted-foreground ml-1">
                      {stat.suffix}
                    </span>
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
        {secondaryStats.map((stat) => (
          <Card key={stat.title} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <p className="text-xl font-bold">
                      {stat.value}
                      <span className="text-sm font-normal text-muted-foreground ml-1">
                        {stat.suffix}
                      </span>
                    </p>
                    {stat.change && (
                      <span
                        className={`text-xs font-medium ${
                          stat.changeType === "positive"
                            ? "text-success"
                            : "text-destructive"
                        }`}
                      >
                        {stat.change}
                      </span>
                    )}
                  </div>
                  {stat.description && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.description}
                    </p>
                  )}
                </div>
                <div
                  className={`p-2 rounded-lg ${
                    stat.urgent ? "bg-warning/10" : "bg-primary/10"
                  }`}
                >
                  <stat.icon
                    className={`h-4 w-4 ${
                      stat.urgent ? "text-warning" : "text-primary"
                    }`}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
