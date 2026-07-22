import { Suspense } from "react";

async function SettlementHistoryDetailContent({
  params,
}: {
  params: Promise<{ settlementId: string }>;
}) {
  const { settlementId } = await params;

  return (
    <p className="text-muted-foreground">
      정산 {settlementId}의 총액·인당 금액·완료율 상세 내역을 조회합니다.
    </p>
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
