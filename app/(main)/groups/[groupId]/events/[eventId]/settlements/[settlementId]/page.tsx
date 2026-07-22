import Link from "next/link";
import { Suspense } from "react";

async function SettlementDetailContent({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string; settlementId: string }>;
}) {
  const { settlementId } = await params;

  return (
    <>
      <p className="text-muted-foreground">
        정산 {settlementId}의 내 분담액과 계좌정보를 확인하고 입금 완료를
        표시합니다.
      </p>
      <Link href="/settlements/history" className="underline">
        정산 이력으로 이동
      </Link>
    </>
  );
}

export default function SettlementDetailPage({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string; settlementId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">정산 현황</h1>
      <Suspense>
        <SettlementDetailContent params={params} />
      </Suspense>
    </div>
  );
}
