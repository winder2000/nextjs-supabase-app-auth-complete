import { Suspense } from "react";

async function GroupMembersContent({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;

  return (
    <p className="text-muted-foreground">
      모임 {groupId}의 가입 신청자를 승인/거절하고, 확정 멤버 명단과 연락처를
      조회하며 멤버를 강퇴할 수 있습니다.
    </p>
  );
}

export default function GroupMembersPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">가입 승인 관리</h1>
      <Suspense>
        <GroupMembersContent params={params} />
      </Suspense>
    </div>
  );
}
