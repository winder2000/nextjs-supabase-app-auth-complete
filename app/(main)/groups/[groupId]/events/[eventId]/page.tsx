import Link from "next/link";
import { Suspense } from "react";

async function EventDetailContent({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string }>;
}) {
  const { groupId, eventId } = await params;

  return (
    <>
      <p className="text-muted-foreground">
        회차 {eventId}의 일시·장소를 확인하고 참석 의사표시, 출석 체크(노쇼
        이력)를 관리합니다.
      </p>
      <Link
        href={`/groups/${groupId}/events/${eventId}/settlements/new`}
        className="underline"
      >
        정산 등록으로 이동
      </Link>
    </>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">회차 상세 / 출석 관리</h1>
      <Suspense>
        <EventDetailContent params={params} />
      </Suspense>
    </div>
  );
}
