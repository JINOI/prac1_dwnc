"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { categoryLabels } from "@/lib/mock-data";
import { getCategoryStats, getMonthlyAssetData } from "@/lib/supabase-queries";
import type { CategoryStats, MonthlyAssetData } from "@/lib/types";

const COLORS = [
  "oklch(0.65 0.15 250)", // primary blue
  "oklch(0.7 0.15 165)",  // teal
  "oklch(0.75 0.15 85)",  // yellow
  "oklch(0.6 0.18 300)",  // purple
  "oklch(0.65 0.2 25)",   // orange
  "oklch(0.55 0.15 200)", // cyan
  "oklch(0.7 0.15 130)",  // green
  "oklch(0.6 0.15 350)",  // pink
];

export function AssetCharts() {
  const [categoryStats, setCategoryStats] = useState<CategoryStats[]>([]);
  const [monthlyAssetData, setMonthlyAssetData] = useState<MonthlyAssetData[]>([]);

  useEffect(() => {
    async function fetchData() {
      const [stats, monthly] = await Promise.all([
        getCategoryStats(),
        getMonthlyAssetData(),
      ]);
      setCategoryStats(stats);
      setMonthlyAssetData(monthly);
    }
    fetchData();
  }, []);

  const pieData = categoryStats.map((item, index) => ({
    name: categoryLabels[item.category] || item.category,
    value: item.count,
    color: COLORS[index % COLORS.length],
  }));

  const barData = monthlyAssetData.map((item) => ({
    month: item.month.split("-")[1] + "월",
    취득: item.acquired,
    처분: item.disposed,
  }));
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">자산 카테고리 분포</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.17 0.005 285)",
                    border: "1px solid oklch(0.28 0.005 285)",
                    borderRadius: "8px",
                    color: "oklch(0.95 0 0)",
                  }}
                  formatter={(value: number) => [`${value}건`, ""]}
                />
                <Legend
                  wrapperStyle={{ fontSize: "12px" }}
                  formatter={(value) => (
                    <span style={{ color: "oklch(0.65 0 0)" }}>{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">월별 자산 변동</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis
                  dataKey="month"
                  stroke="oklch(0.65 0 0)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="oklch(0.65 0 0)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.17 0.005 285)",
                    border: "1px solid oklch(0.28 0.005 285)",
                    borderRadius: "8px",
                    color: "oklch(0.95 0 0)",
                  }}
                  formatter={(value: number) => [`${value}건`, ""]}
                />
                <Bar
                  dataKey="취득"
                  fill="oklch(0.65 0.15 250)"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="처분"
                  fill="oklch(0.55 0.2 25)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
