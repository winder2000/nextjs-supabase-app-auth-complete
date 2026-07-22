import { Suspense } from "react";

async function GroupEditContent({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;

  return (
    <p className="text-muted-foreground">
      모임 {groupId}의 제목, 유형, 장소, 정원, 반복 규칙을 수정합니다.
    </p>
  );
}

export default function GroupEditPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">모임 수정</h1>
      <Suspense>
        <GroupEditContent params={params} />
      </Suspense>
    </div>
  );
}
