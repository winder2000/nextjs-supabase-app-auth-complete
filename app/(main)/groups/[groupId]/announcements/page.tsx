import { Suspense } from "react";

async function AnnouncementsContent({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;

  return (
    <p className="text-muted-foreground">
      모임 {groupId}의 공지를 작성하고 작성일순으로 조회하며, 읽음 인원을
      확인합니다.
    </p>
  );
}

export default function AnnouncementsPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">공지</h1>
      <Suspense>
        <AnnouncementsContent params={params} />
      </Suspense>
    </div>
  );
}
