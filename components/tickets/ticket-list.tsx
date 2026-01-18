"use client";

import { useSearchParams } from "next/navigation";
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Eye,
  UserPlus,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { tickets, ticketStatusLabels, ticketTypeLabels } from "@/lib/mock-data";
import type { TicketStatus, TicketType } from "@/lib/types";

const statusColors: Record<TicketStatus, string> = {
  OPEN: "bg-warning/10 text-warning border-warning/20",
  IN_PROGRESS: "bg-primary/10 text-primary border-primary/20",
  RESOLVED: "bg-success/10 text-success border-success/20",
  CLOSED: "bg-muted text-muted-foreground border-border",
};

const typeColors: Record<TicketType, string> = {
  NEW_REQUEST: "bg-primary/10 text-primary border-primary/20",
  REPAIR: "bg-warning/10 text-warning border-warning/20",
  RETURN: "bg-chart-2/10 text-chart-2 border-chart-2/20",
};

const priorityColors = {
  LOW: "bg-muted text-muted-foreground",
  MEDIUM: "bg-warning/10 text-warning",
  HIGH: "bg-destructive/10 text-destructive",
};

const priorityLabels = {
  LOW: "낮음",
  MEDIUM: "보통",
  HIGH: "높음",
};

export function TicketList() {
  const searchParams = useSearchParams();
  const statusFilter = searchParams.get("status");
  const typeFilter = searchParams.get("type");

  const filteredTickets = tickets.filter((ticket) => {
    if (statusFilter && statusFilter !== "all" && ticket.status !== statusFilter)
      return false;
    if (typeFilter && typeFilter !== "all" && ticket.type !== typeFilter)
      return false;
    return true;
  });

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return "오늘";
    if (days === 1) return "어제";
    if (days < 7) return `${days}일 전`;
    return date.toLocaleDateString("ko-KR");
  };

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="w-[80px]">상태</TableHead>
              <TableHead>제목</TableHead>
              <TableHead className="hidden md:table-cell">유형</TableHead>
              <TableHead className="hidden lg:table-cell">요청자</TableHead>
              <TableHead className="hidden md:table-cell">우선순위</TableHead>
              <TableHead className="hidden lg:table-cell">담당자</TableHead>
              <TableHead className="hidden md:table-cell">요청일</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTickets.map((ticket) => (
              <TableRow key={ticket.id} className="border-border">
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`${statusColors[ticket.status]}`}
                  >
                    {ticketStatusLabels[ticket.status]}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Link
                    href={`/tickets/${ticket.id}`}
                    className="font-medium hover:text-primary transition-colors block"
                  >
                    {ticket.title}
                  </Link>
                  {ticket.assetName && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      관련 자산: {ticket.assetName}
                    </p>
                  )}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <Badge
                    variant="outline"
                    className={`${typeColors[ticket.type]} font-normal`}
                  >
                    {ticketTypeLabels[ticket.type]}
                  </Badge>
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="bg-secondary text-xs">
                        {ticket.requesterName.slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{ticket.requesterName}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <div className="flex items-center gap-1.5">
                    {ticket.priority === "HIGH" && (
                      <AlertCircle className="h-3.5 w-3.5 text-destructive" />
                    )}
                    <Badge
                      variant="secondary"
                      className={`${priorityColors[ticket.priority]} font-normal`}
                    >
                      {priorityLabels[ticket.priority]}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground">
                  {ticket.assigneeName || "-"}
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">
                  {formatDate(ticket.createdAt)}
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
                        <Link href={`/tickets/${ticket.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          상세보기
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <UserPlus className="mr-2 h-4 w-4" />
                        담당자 지정
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        완료 처리
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <XCircle className="mr-2 h-4 w-4" />
                        종료
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredTickets.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">
              검색 조건에 맞는 티켓이 없습니다.
            </p>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">
            총 {filteredTickets.length}건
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
