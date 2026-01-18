import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ArrowLeft,
  Edit,
  QrCode,
  UserPlus,
  Trash2,
  Monitor,
  Cloud,
  Calendar,
  MapPin,
  Tag,
  DollarSign,
  Clock,
  User,
  History,
  Plus,
  RefreshCw,
  Wrench,
} from "lucide-react";
import {
  assets,
  assetHistory,
  categoryLabels,
  statusLabels,
} from "@/lib/mock-data";
import type { ActionType, AssetStatus } from "@/lib/types";

const statusColors: Record<AssetStatus, string> = {
  AVAILABLE: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  IN_USE: "bg-success/10 text-success border-success/20",
  MAINTENANCE: "bg-warning/10 text-warning border-warning/20",
  DISCARDED: "bg-muted text-muted-foreground border-border",
};

const actionTypeIcons: Record<ActionType, typeof Plus> = {
  CREATE: Plus,
  ASSIGN: User,
  RETURN: RefreshCw,
  STATUS_CHANGE: Wrench,
  UPDATE_INFO: RefreshCw,
};

const actionTypeLabels: Record<ActionType, string> = {
  CREATE: "자산 등록",
  ASSIGN: "자산 할당",
  RETURN: "자산 반납",
  STATUS_CHANGE: "상태 변경",
  UPDATE_INFO: "정보 수정",
};

export default async function AssetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const asset = assets.find((a) => a.id === id);

  if (!asset) {
    notFound();
  }

  const history = assetHistory
    .filter((h) => h.assetId === id)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const formatCurrency = (value?: number) => {
    if (!value) return "-";
    return new Intl.NumberFormat("ko-KR", {
      style: "currency",
      currency: "KRW",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (date?: Date) => {
    if (!date) return "-";
    return date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const TypeIcon = asset.type === "PHYSICAL" ? Monitor : Cloud;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/assets">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                asset.type === "PHYSICAL" ? "bg-primary/10" : "bg-chart-4/10"
              }`}
            >
              <TypeIcon
                className={`h-5 w-5 ${
                  asset.type === "PHYSICAL" ? "text-primary" : "text-chart-4"
                }`}
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{asset.name}</h1>
              <p className="text-muted-foreground">{asset.managementNumber}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <QrCode className="mr-2 h-4 w-4" />
            QR 출력
          </Button>
          <Button variant="outline" size="sm">
            <UserPlus className="mr-2 h-4 w-4" />
            할당/회수
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/assets/${id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              수정
            </Link>
          </Button>
          <Button variant="outline" size="sm" className="text-destructive bg-transparent">
            <Trash2 className="mr-2 h-4 w-4" />
            삭제
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">기본 정보</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">카테고리</p>
                  <p className="font-medium">
                    {categoryLabels[asset.category] || asset.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">상태</p>
                  <Badge
                    variant="outline"
                    className={`${statusColors[asset.status]} mt-0.5`}
                  >
                    {statusLabels[asset.status]}
                  </Badge>
                </div>
              </div>

              {asset.modelName && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <Monitor className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">모델명</p>
                    <p className="font-medium">{asset.modelName}</p>
                  </div>
                </div>
              )}

              {asset.serialNumber && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <Tag className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">시리얼 번호</p>
                    <p className="font-medium font-mono text-sm">
                      {asset.serialNumber}
                    </p>
                  </div>
                </div>
              )}

              {asset.location && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">위치</p>
                    <p className="font-medium">{asset.location}</p>
                  </div>
                </div>
              )}

              {asset.currentUserName && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <User className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">현재 사용자</p>
                    <p className="font-medium">{asset.currentUserName}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">구매/재무 정보</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">취득일</p>
                  <p className="font-medium">{formatDate(asset.purchaseDate)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">취득가</p>
                  <p className="font-medium">
                    {formatCurrency(asset.purchasePrice)}
                  </p>
                </div>
              </div>

              {asset.depreciationYears && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">감가상각 내용연수</p>
                    <p className="font-medium">{asset.depreciationYears}년</p>
                  </div>
                </div>
              )}

              {asset.renewalDate && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">갱신/만료일</p>
                    <p className="font-medium">{formatDate(asset.renewalDate)}</p>
                  </div>
                </div>
              )}

              {asset.subscriptionCycle && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <RefreshCw className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">결제 주기</p>
                    <p className="font-medium">
                      {asset.subscriptionCycle === "MONTHLY" ? "월간" : "연간"}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <History className="h-4 w-4" />
                변경 이력
              </CardTitle>
            </CardHeader>
            <CardContent>
              {history.length > 0 ? (
                <div className="relative space-y-4">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                  {history.map((item) => {
                    const Icon = actionTypeIcons[item.actionType];
                    return (
                      <div key={item.id} className="relative flex gap-3 pl-2">
                        <div className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full bg-secondary border-2 border-background">
                          <Icon className="h-3 w-3 text-muted-foreground" />
                        </div>
                        <div className="ml-8 flex-1">
                          <p className="text-sm font-medium">
                            {actionTypeLabels[item.actionType]}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.description}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Avatar className="h-4 w-4">
                              <AvatarFallback className="text-[8px] bg-secondary">
                                {item.actorName.slice(0, 1)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-xs text-muted-foreground">
                              {item.actorName}
                            </span>
                            <Separator
                              orientation="vertical"
                              className="h-3"
                            />
                            <span className="text-xs text-muted-foreground">
                              {item.createdAt.toLocaleDateString("ko-KR")}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  변경 이력이 없습니다.
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <QrCode className="h-4 w-4" />
                QR 코드
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="w-32 h-32 bg-secondary rounded-lg flex items-center justify-center">
                <QrCode className="h-16 w-16 text-muted-foreground" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {asset.managementNumber}
              </p>
              <Button variant="outline" size="sm" className="mt-3 bg-transparent">
                라벨 인쇄
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
