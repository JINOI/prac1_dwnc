"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent } from "@/components/ui/card";
import {
  MoreHorizontal,
  Eye,
  Edit,
  UserPlus,
  Trash2,
  QrCode,
  Monitor,
  Cloud,
} from "lucide-react";
import { categoryLabels, statusLabels } from "@/lib/mock-data";
import { getAssets } from "@/lib/supabase-queries";
import type { AssetStatus, AssetType, Asset } from "@/lib/types";

const statusColors: Record<AssetStatus, string> = {
  AVAILABLE: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  IN_USE: "bg-success/10 text-success border-success/20",
  MAINTENANCE: "bg-warning/10 text-warning border-warning/20",
  DISCARDED: "bg-muted text-muted-foreground border-border",
};

const typeIcons: Record<AssetType, typeof Monitor> = {
  PHYSICAL: Monitor,
  DIGITAL: Cloud,
};

export function AssetList() {
  const searchParams = useSearchParams();
  const typeFilter = searchParams.get("type");
  const statusFilter = searchParams.get("status");
  const categoryFilter = searchParams.get("category");
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAssets() {
      setLoading(true);
      const data = await getAssets({
        type: typeFilter || undefined,
        status: statusFilter && statusFilter !== "all" ? statusFilter : undefined,
        category: categoryFilter && categoryFilter !== "all" ? categoryFilter : undefined,
      });
      setAssets(data);
      setLoading(false);
    }
    fetchAssets();
  }, [typeFilter, statusFilter, categoryFilter]);

  const formatCurrency = (value?: number) => {
    if (!value) return "-";
    return new Intl.NumberFormat("ko-KR", {
      style: "currency",
      currency: "KRW",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="w-[50px]">유형</TableHead>
              <TableHead>자산명</TableHead>
              <TableHead className="hidden md:table-cell">관리번호</TableHead>
              <TableHead className="hidden lg:table-cell">카테고리</TableHead>
              <TableHead>상태</TableHead>
              <TableHead className="hidden md:table-cell">담당자</TableHead>
              <TableHead className="hidden lg:table-cell text-right">
                취득가
              </TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  로딩 중...
                </TableCell>
              </TableRow>
            ) : (
              assets.map((asset) => {
              const TypeIcon = typeIcons[asset.type];
              return (
                <TableRow key={asset.id} className="border-border">
                  <TableCell>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                        asset.type === "PHYSICAL"
                          ? "bg-primary/10"
                          : "bg-chart-4/10"
                      }`}
                    >
                      <TypeIcon
                        className={`h-4 w-4 ${
                          asset.type === "PHYSICAL"
                            ? "text-primary"
                            : "text-chart-4"
                        }`}
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/assets/${asset.id}`}
                      className="font-medium hover:text-primary transition-colors"
                    >
                      {asset.name}
                    </Link>
                    <p className="text-xs text-muted-foreground md:hidden">
                      {asset.managementNumber}
                    </p>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {asset.managementNumber}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <Badge variant="secondary" className="font-normal">
                      {categoryLabels[asset.category] || asset.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`${statusColors[asset.status]}`}
                    >
                      {statusLabels[asset.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {asset.currentUserName || "-"}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-right text-muted-foreground">
                    {formatCurrency(asset.purchasePrice)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/assets/${asset.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            상세보기
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/assets/${asset.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            수정
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <UserPlus className="mr-2 h-4 w-4" />
                          할당/회수
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <QrCode className="mr-2 h-4 w-4" />
                          QR코드 출력
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          삭제
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            }))}
          </TableBody>
        </Table>

        {!loading && assets.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">
              검색 조건에 맞는 자산이 없습니다.
            </p>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">
            총 {assets.length}건
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              이전
            </Button>
            <Button variant="outline" size="sm" disabled>
              다음
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
