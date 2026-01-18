import { Suspense } from "react";
import { AssetList } from "@/components/assets/asset-list";
import { AssetFilters } from "@/components/assets/asset-filters";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function AssetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">자산 관리</h1>
          <p className="text-muted-foreground">
            회사의 모든 자산을 조회하고 관리합니다.
          </p>
        </div>
        <Button asChild>
          <Link href="/assets/new">
            <Plus className="mr-2 h-4 w-4" />
            자산 등록
          </Link>
        </Button>
      </div>

      <Suspense fallback={<div>로딩중...</div>}>
        <AssetFilters />
        <AssetList />
      </Suspense>
    </div>
  );
}
