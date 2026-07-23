import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SETTLEMENT_SHARE_STATUS_COLORS } from "@/lib/mock/design-tokens";
import { getMockProfileById } from "@/lib/mock/profiles";
import {
  getMockSettlementById,
  getMockSettlementCompletionRate,
  getMockSharesBySettlementId,
} from "@/lib/mock/settlements";
import type { SettlementShare } from "@/lib/types/domain";

const SETTLEMENT_SHARE_STATUS_LABELS: Record<
  SettlementShare["status"],
  string
> = {
  requested: "입금 대기",
  paid_reported: "입금 확인 중",
  confirmed: "확인 완료",
};

async function SettlementHistoryDetailContent({
  params,
}: {
  params: Promise<{ settlementId: string }>;
}) {
  const { settlementId } = await params;
  const settlement = getMockSettlementById(settlementId);

  if (!settlement) {
    notFound();
  }

  const shares = getMockSharesBySettlementId(settlementId);
  const perPersonAmount = shares.length > 0 ? shares[0].share_amount : 0;
  const completionRate = getMockSettlementCompletionRate(settlementId);

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardContent className="flex flex-col gap-2 p-4">
          <h2 className="font-semibold">{settlement.title}</h2>
          <p className="text-sm text-muted-foreground">
            {settlement.account_info}
          </p>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">총액</span>
            <span className="font-semibold">
              {settlement.total_amount.toLocaleString()}원
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">인당 금액</span>
            <span className="font-semibold">
              {perPersonAmount.toLocaleString()}원
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">완료율</span>
            <span className="font-semibold">{completionRate}%</span>
          </div>
        </CardContent>
      </Card>

      <section className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">참여자별 내역</h3>
        <div className="flex flex-col gap-2">
          {shares.map((share) => {
            const profile = getMockProfileById(share.profile_id);
            return (
              <Card key={share.id}>
                <CardContent className="flex items-center justify-between gap-2 p-3">
                  <div className="flex items-center gap-2">
                    <Avatar>
                      <AvatarFallback>
                        {profile?.name?.slice(0, 1) ?? "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">
                        {profile?.name ?? "알 수 없음"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {share.share_amount.toLocaleString()}원
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={SETTLEMENT_SHARE_STATUS_COLORS[share.status]}
                  >
                    {SETTLEMENT_SHARE_STATUS_LABELS[share.status]}
                  </Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default function SettlementHistoryDetailPage({
  params,
}: {
  params: Promise<{ settlementId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">정산 이력 상세</h1>
      <Suspense>
        <SettlementHistoryDetailContent params={params} />
      </Suspense>
    </div>
  );
}
