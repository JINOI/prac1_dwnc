import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  UserPlus,
  CheckCircle,
  XCircle,
  Package,
  Clock,
  User,
  AlertCircle,
  Send,
} from "lucide-react";
import {
  tickets,
  ticketComments,
  ticketStatusLabels,
  ticketTypeLabels,
} from "@/lib/mock-data";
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

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = tickets.find((t) => t.id === id);

  if (!ticket) {
    notFound();
  }

  const comments = ticketComments
    .filter((c) => c.ticketId === id)
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/tickets">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <Badge
              variant="outline"
              className={`${statusColors[ticket.status]}`}
            >
              {ticketStatusLabels[ticket.status]}
            </Badge>
            <Badge
              variant="outline"
              className={`${typeColors[ticket.type]} font-normal`}
            >
              {ticketTypeLabels[ticket.type]}
            </Badge>
          </div>
          <h1 className="text-2xl font-bold tracking-tight mt-2">
            {ticket.title}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <UserPlus className="mr-2 h-4 w-4" />
            담당자 지정
          </Button>
          <Button variant="outline" size="sm">
            <CheckCircle className="mr-2 h-4 w-4" />
            완료 처리
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-destructive bg-transparent"
          >
            <XCircle className="mr-2 h-4 w-4" />
            종료
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">요청 내용</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {ticket.description}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">댓글</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {comments.length > 0 ? (
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <Avatar className="h-8 w-8 shrink-0">
                        <AvatarFallback className="bg-secondary text-xs">
                          {comment.authorName.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">
                            {comment.authorName}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(comment.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {comment.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  아직 댓글이 없습니다.
                </p>
              )}

              <Separator />

              <div className="flex gap-3">
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    김관
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <Textarea
                    placeholder="댓글을 입력하세요..."
                    className="min-h-[80px] resize-none"
                  />
                  <div className="flex justify-end">
                    <Button size="sm">
                      <Send className="mr-2 h-4 w-4" />
                      댓글 작성
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">티켓 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <User className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">요청자</p>
                  <p className="font-medium">{ticket.requesterName}</p>
                  <p className="text-xs text-muted-foreground">
                    {ticket.requesterEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">우선순위</p>
                  <Badge
                    variant="secondary"
                    className={`${priorityColors[ticket.priority]} font-normal mt-0.5`}
                  >
                    {priorityLabels[ticket.priority]}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">요청일</p>
                  <p className="font-medium">
                    {ticket.createdAt.toLocaleDateString("ko-KR")}
                  </p>
                </div>
              </div>

              {ticket.assigneeName && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <UserPlus className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">담당자</p>
                    <p className="font-medium">{ticket.assigneeName}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {ticket.assetName && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-base font-medium flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  관련 자산
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Link
                  href={`/assets/${ticket.assetId}`}
                  className="block p-3 rounded-lg bg-secondary hover:bg-accent transition-colors"
                >
                  <p className="font-medium text-sm">{ticket.assetName}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    자세히 보기
                  </p>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
