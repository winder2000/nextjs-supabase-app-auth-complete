import Link from "next/link";
import { Suspense } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getMockEventById } from "@/lib/mock/events";
import { getMockGroupById } from "@/lib/mock/groups";
import {
  getMockSettlementCompletionRate,
  getMockSharesBySettlementId,
  mockSettlements,
} from "@/lib/mock/settlements";

async function SettlementHistoryContent() {
  const rows = mockSettlements
    .map((settlement) => {
      const event = getMockEventById(settlement.event_id);
      const group = event ? getMockGroupById(event.group_id) : undefined;
      const shares = getMockSharesBySettlementId(settlement.id);
      const perPersonAmount = shares.length > 0 ? shares[0].share_amount : 0;
      const completionRate = getMockSettlementCompletionRate(settlement.id);
      return { settlement, event, group, perPersonAmount, completionRate };
    })
    .sort(
      (a, b) =>
        new Date(b.settlement.created_at).getTime() -
        new Date(a.settlement.created_at).getTime()
    );

  return (
    <div className="flex flex-col gap-2">
      {rows.map((row) => (
        <Link
          key={row.settlement.id}
          href={`/settlements/history/${row.settlement.id}`}
        >
          <Card className="transition-colors hover:bg-accent/50">
            <CardContent className="flex flex-col gap-2 p-4">
              <div className="flex items-center justify-between">
                <p className="font-medium">{row.settlement.title}</p>
                <span className="text-xs text-muted-foreground">
                  {row.group?.name}
                </span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>
                  총액 {row.settlement.total_amount.toLocaleString()}원
                </span>
                <span>인당 {row.perPersonAmount.toLocaleString()}원</span>
              </div>
              <div className="flex items-center gap-2">
                <Progress value={row.completionRate} className="h-2 flex-1" />
                <span className="text-xs text-muted-foreground">
                  {row.completionRate}%
                </span>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}

export default function SettlementHistoryPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">정산 이력</h1>
      <Suspense>
        <SettlementHistoryContent />
      </Suspense>
    </div>
  );
}
