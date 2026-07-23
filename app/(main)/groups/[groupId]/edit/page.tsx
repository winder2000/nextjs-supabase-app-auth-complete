import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getMockGroupById } from "@/lib/mock/groups";
import { GroupEditForm } from "./group-edit-form";

async function GroupEditContent({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const group = getMockGroupById(groupId);

  if (!group) {
    notFound();
  }

  return <GroupEditForm group={group} />;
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
