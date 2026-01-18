import { StatCards } from "@/components/dashboard/stat-cards";
import { AssetCharts } from "@/components/dashboard/asset-charts";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { currentUser } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">
          안녕하세요, {currentUser.name}님. 오늘의 자산 현황입니다.
        </p>
      </div>

      <StatCards />
      <AssetCharts />
      <RecentActivity />
    </div>
  );
}
