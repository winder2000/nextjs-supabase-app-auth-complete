import Link from "next/link";
import { Suspense } from "react";

async function SettlementNewContent({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string }>;
}) {
  const { groupId, eventId } = await params;

  return (
    <>
      <p className="text-muted-foreground">
        회차 {eventId}의 비용 항목과 계좌정보를 입력해 출석 확정 인원 기준 균등
        분담을 요청합니다.
      </p>
      <Link
        href={`/groups/${groupId}/events/${eventId}/settlements/1`}
        className="underline"
      >
        정산 현황 보기 (예시)
      </Link>
    </>
  );
}

export default function SettlementNewPage({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">정산 등록</h1>
      <Suspense>
        <SettlementNewContent params={params} />
      </Suspense>
    </div>
  );
}
