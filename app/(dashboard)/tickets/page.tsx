import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { TicketList } from "@/components/tickets/ticket-list";
import { TicketFilters } from "@/components/tickets/ticket-filters";

export default function TicketsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">티켓 관리</h1>
          <p className="text-muted-foreground">
            자산 요청, 수리, 반납 등 티켓을 관리합니다.
          </p>
        </div>
        <Button asChild>
          <Link href="/tickets/new">
            <Plus className="mr-2 h-4 w-4" />
            티켓 생성
          </Link>
        </Button>
      </div>

      <Suspense fallback={<div>로딩중...</div>}>
        <TicketFilters />
        <TicketList />
      </Suspense>
    </div>
  );
}
