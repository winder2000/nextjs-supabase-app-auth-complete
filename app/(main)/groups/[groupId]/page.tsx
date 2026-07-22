import Link from "next/link";
import { Suspense } from "react";

async function GroupDetailContent({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;

  return (
    <nav className="flex flex-col gap-2">
      <Link href={`/groups/${groupId}/members`} className="underline">
        가입 승인 관리
      </Link>
      <Link href={`/groups/${groupId}/announcements`} className="underline">
        공지
      </Link>
      <Link href={`/groups/${groupId}/edit`} className="underline">
        모임 수정
      </Link>
      <Link href={`/groups/${groupId}/events/1`} className="underline">
        회차 상세 보기 (예시)
      </Link>
    </nav>
  );
}

export default function GroupDetailPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">모임 상세</h1>
      <p className="text-muted-foreground">
        모임 기본정보, 예정 회차, 멤버 미리보기를 확인하고 가입을 신청할 수
        있습니다.
      </p>
      <Suspense>
        <GroupDetailContent params={params} />
      </Suspense>
    </div>
  );
}
