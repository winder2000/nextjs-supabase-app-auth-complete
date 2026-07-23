import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getMockGroupById } from "@/lib/mock/groups";
import { getMockMembersByGroupId } from "@/lib/mock/members";
import {
  getMockProfileById,
  MOCK_CURRENT_PROFILE_ID,
} from "@/lib/mock/profiles";
import { MembersManager } from "./members-manager";

async function GroupMembersContent({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const group = getMockGroupById(groupId);

  if (!group) {
    notFound();
  }

  const members = getMockMembersByGroupId(groupId);
  const isOwner = group.owner_id === MOCK_CURRENT_PROFILE_ID;

  const requestedRows = members
    .filter((member) => member.status === "requested")
    .map((member) => ({
      member,
      profile: getMockProfileById(member.profile_id),
    }));

  const approvedRows = members
    .filter((member) => member.status === "approved")
    .map((member) => ({
      member,
      profile: getMockProfileById(member.profile_id),
    }));

  return (
    <MembersManager
      requestedRows={requestedRows}
      approvedRows={approvedRows}
      isOwner={isOwner}
    />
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
