"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ArrowRight,
  Package,
  UserPlus,
  Wrench,
  RefreshCw,
  Plus,
} from "lucide-react";
import {
  assetHistory,
  tickets,
  ticketStatusLabels,
  ticketTypeLabels,
} from "@/lib/mock-data";
import type { ActionType, TicketStatus } from "@/lib/types";

const actionTypeIcons: Record<ActionType, typeof Package> = {
  CREATE: Plus,
  ASSIGN: UserPlus,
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

const ticketStatusColors: Record<TicketStatus, string> = {
  OPEN: "bg-warning/10 text-warning border-warning/20",
  IN_PROGRESS: "bg-primary/10 text-primary border-primary/20",
  RESOLVED: "bg-success/10 text-success border-success/20",
  CLOSED: "bg-muted text-muted-foreground border-border",
};

export function RecentActivity() {
  const recentHistory = assetHistory
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 5);

  const recentTickets = tickets
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, 5);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-medium">최근 자산 변동</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/assets" className="text-xs text-muted-foreground">
              전체보기
              <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentHistory.map((history) => {
              const Icon = actionTypeIcons[history.actionType];
              return (
                <div key={history.id} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {actionTypeLabels[history.actionType]}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {history.description}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-muted-foreground">
                      {history.actorName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {history.createdAt.toLocaleDateString("ko-KR")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-medium">최근 티켓</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/tickets" className="text-xs text-muted-foreground">
              전체보기
              <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTickets.map((ticket) => (
              <Link
                key={ticket.id}
                href={`/tickets/${ticket.id}`}
                className="flex items-start gap-3 group"
              >
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback className="bg-secondary text-xs">
                    {ticket.requesterName.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                    {ticket.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {ticketTypeLabels[ticket.type]}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {ticket.requesterName}
                    </span>
                  </div>
                </div>
                <div className="shrink-0">
                  <Badge
                    variant="outline"
                    className={`text-xs ${ticketStatusColors[ticket.status]}`}
                  >
                    {ticketStatusLabels[ticket.status]}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
