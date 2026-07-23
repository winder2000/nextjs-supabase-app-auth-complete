import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  mockEventParticipants,
  getMockEventById,
  getMockEventsByGroupId,
  getMockParticipantsByEventId,
} from "@/lib/mock/events";
import { getMockApprovedMembershipsByProfileId } from "@/lib/mock/members";
import { getMockGroupById, getMockGroupsByOwnerId } from "@/lib/mock/groups";
import {
  getMockProfileById,
  MOCK_CURRENT_PROFILE_ID,
} from "@/lib/mock/profiles";
import { GroupLeaveButton } from "./group-leave-button";
import { ProfileEditor } from "./profile-editor";

/**
 * F015 자동 승계 대상 계산: 이 모임의 예정 회차 중 event_datetime이 가장 이른 회차에서
 * rsvp="attending"인 참여자(방장 본인 제외) 중 첫 번째를 다음 방장 후보로 본다.
 */
function findNextOwnerName(groupId: string): string | null {
  const upcomingEvents = getMockEventsByGroupId(groupId)
    .filter((event) => event.status === "scheduled")
    .sort(
      (a, b) =>
        new Date(a.event_datetime).getTime() -
        new Date(b.event_datetime).getTime()
    );

  for (const event of upcomingEvents) {
    const candidate = getMockParticipantsByEventId(event.id).find(
      (participant) =>
        participant.rsvp === "attending" &&
        participant.profile_id !== MOCK_CURRENT_PROFILE_ID
    );
    if (candidate) {
      return getMockProfileById(candidate.profile_id)?.name ?? null;
    }
  }
  return null;
}

async function MePageContent() {
  const profile = getMockProfileById(MOCK_CURRENT_PROFILE_ID);

  const noShowRecords = mockEventParticipants
    .filter(
      (participant) =>
        participant.profile_id === MOCK_CURRENT_PROFILE_ID &&
        participant.attendance === "no_show"
    )
    .map((participant) => ({
      participant,
      event: getMockEventById(participant.event_id),
    }));

  const myGroups = getMockApprovedMembershipsByProfileId(
    MOCK_CURRENT_PROFILE_ID
  )
    .map((member) => getMockGroupById(member.group_id))
    .filter((group): group is NonNullable<typeof group> => group !== undefined);

  const ownedGroupIds = new Set(
    getMockGroupsByOwnerId(MOCK_CURRENT_PROFILE_ID).map((group) => group.id)
  );

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">프로필</h2>
        <ProfileEditor
          defaultValues={{
            name: profile?.name ?? "",
            phone: profile?.phone ?? "",
          }}
        />
      </section>

      <Separator />

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-semibold">
          내 노쇼 이력 ({noShowRecords.length})
        </h2>
        {noShowRecords.length === 0 ? (
          <p className="text-sm text-muted-foreground">노쇼 이력이 없습니다.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {noShowRecords.map(({ participant, event }) => (
              <Card key={participant.id}>
                <CardContent className="flex items-center justify-between p-3">
                  <span className="text-sm">
                    {event?.title ?? "알 수 없는 회차"}
                  </span>
                  <Badge
                    variant="outline"
                    className="border-red-200 bg-red-100 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
                  >
                    노쇼
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <Separator />

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-semibold">모임 탈퇴</h2>
        <div className="flex flex-col gap-2">
          {myGroups.map((group) => (
            <GroupLeaveButton
              key={group.id}
              groupName={group.name}
              isOwner={ownedGroupIds.has(group.id)}
              nextOwnerName={
                ownedGroupIds.has(group.id) ? findNextOwnerName(group.id) : null
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function MePage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">마이페이지</h1>
      <Suspense>
        <MePageContent />
      </Suspense>
    </div>
  );
}
