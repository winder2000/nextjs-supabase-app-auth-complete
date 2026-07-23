"use client";

import { useRouter } from "next/navigation";
import { GroupForm } from "@/components/group-form";
import type { Group } from "@/lib/types/domain";
import type { GroupFormValues } from "@/lib/schemas/group-schema";

/** 모임 수정 폼: 기존 모임 정보를 기본값으로 채우고 제출 시 모임 상세로 이동 */
export function GroupEditForm({ group }: { group: Group }) {
  const router = useRouter();

  const handleUpdated = (values: GroupFormValues) => {
    // TODO(Phase 3 Task 009~010): 실제 Server Action(모임 수정) 연동 후 revalidate
    console.log("[모임 수정 시뮬레이션]", { groupId: group.id, values });
    router.push(`/groups/${group.id}`);
  };

  return (
    <GroupForm
      defaultValues={{
        name: group.name,
        type: group.type,
        description: group.description ?? "",
      }}
      submitLabel="수정 완료"
      onSubmitValues={handleUpdated}
    />
  );
}
