import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Users,
  Building2,
  CreditCard,
  Crown,
} from "lucide-react";
import { departments, currentCompany, users } from "@/lib/mock-data";
import type { Plan } from "@/lib/types";
import { Suspense } from "react";
import Loading from "./loading";

const planLabels: Record<Plan, string> = {
  FREE: "무료",
  PRO: "프로",
  ENTERPRISE: "엔터프라이즈",
};

const planColors: Record<Plan, string> = {
  FREE: "bg-secondary text-secondary-foreground border-border",
  PRO: "bg-primary/10 text-primary border-primary/20",
  ENTERPRISE: "bg-chart-4/10 text-chart-4 border-chart-4/20",
};

export default function OrganizationPage() {
  return (
    <Suspense fallback={<Loading />}>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">조직 관리</h1>
            <p className="text-muted-foreground">
              회사 정보와 부서를 관리합니다.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                회사명
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{currentCompany.name}</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                구독 플랜
              </CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className={`${planColors[currentCompany.plan]}`}
                >
                  <Crown className="mr-1 h-3 w-3" />
                  {planLabels[currentCompany.plan]}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                업그레이드하여 더 많은 기능을 사용하세요
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                총 사용자
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {users.length}
                <span className="text-sm font-normal text-muted-foreground ml-1">
                  명
                </span>
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-medium">부서 관리</CardTitle>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              부서 추가
            </Button>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="부서명으로 검색..."
                  className="pl-9 bg-secondary border-0"
                />
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>부서명</TableHead>
                  <TableHead>상위 부서</TableHead>
                  <TableHead className="text-right">인원</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departments.map((dept) => {
                  const parentDept = departments.find(
                    (d) => d.id === dept.parentId
                  );
                  return (
                    <TableRow key={dept.id} className="border-border">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <span className="font-medium">{dept.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {parentDept?.name || "-"}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="secondary">{dept.memberCount}명</Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              수정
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
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Suspense>
  );
}
