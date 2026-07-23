import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CalendarIcon, MapPinIcon, PencilIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  GROUP_TYPE_COLORS,
  GROUP_TYPE_ICONS,
  GROUP_TYPE_LABELS,
  TOUCH_TARGET_MIN_HEIGHT_CLASS,
} from "@/lib/mock/design-tokens";
import { getMockGroupById } from "@/lib/mock/groups";
import { getMockEventsByGroupId } from "@/lib/mock/events";
import {
  getMockMemberByGroupAndProfile,
  getMockMembersByGroupId,
} from "@/lib/mock/members";
import {
  getMockProfileById,
  MOCK_CURRENT_PROFILE_ID,
} from "@/lib/mock/profiles";
import { JoinRequestButton } from "./join-request-button";

function formatEventDateTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

async function GroupDetailContent({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const group = getMockGroupById(groupId);

  if (!group) {
    notFound();
  }

  const Icon = GROUP_TYPE_ICONS[group.type];
  const colors = GROUP_TYPE_COLORS[group.type];

  const upcomingEvents = getMockEventsByGroupId(groupId)
    .filter((event) => event.status === "scheduled")
    .sort(
      (a, b) =>
        new Date(a.event_datetime).getTime() -
        new Date(b.event_datetime).getTime()
    );

  const approvedMembers = getMockMembersByGroupId(groupId).filter(
    (member) => member.status === "approved"
  );

  const myMembership = getMockMemberByGroupAndProfile(
    groupId,
    MOCK_CURRENT_PROFILE_ID
  );
  const isOwner = group.owner_id === MOCK_CURRENT_PROFILE_ID;

  return (
    <div className="flex flex-col gap-6">
      {/* 모임 기본정보 */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-full ${colors.iconBg}`}
              >
                <Icon size={24} className={colors.iconText} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold">{group.name}</h2>
                  <Badge variant="outline" className={colors.badge}>
                    {GROUP_TYPE_LABELS[group.type]}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  멤버 {approvedMembers.length}명
                </p>
              </div>
            </div>
            {isOwner && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
              >
                <Link href={`/groups/${groupId}/edit`}>
                  <PencilIcon className="size-4" />
                  수정
                </Link>
              </Button>
            )}
          </div>
          {group.description && (
            <p className="text-sm text-muted-foreground">{group.description}</p>
          )}
        </CardContent>
      </Card>

      {/* 가입 신청 (owner는 이미 멤버이므로 버튼 노출 불필요) */}
      {!isOwner && (
        <JoinRequestButton initialStatus={myMembership?.status ?? null} />
      )}

      {/* 멤버 미리보기 */}
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">멤버</h3>
        <div className="flex -space-x-2">
          {approvedMembers.slice(0, 8).map((member) => {
            const profile = getMockProfileById(member.profile_id);
            return (
              <Avatar key={member.id} className="ring-2 ring-background">
                <AvatarFallback>
                  {profile?.name?.slice(0, 1) ?? "?"}
                </AvatarFallback>
              </Avatar>
            );
          })}
          {approvedMembers.length > 8 && (
            <div className="flex size-8 items-center justify-center rounded-full bg-muted text-xs text-muted-foreground ring-2 ring-background">
              +{approvedMembers.length - 8}
            </div>
          )}
        </div>
      </div>

      {/* 예정 회차 목록 */}
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">예정된 회차</h3>
        {upcomingEvents.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            예정된 회차가 없습니다.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {upcomingEvents.map((event) => (
              <Link
                key={event.id}
                href={`/groups/${groupId}/events/${event.id}`}
              >
                <Card className="transition-colors hover:bg-accent/50">
                  <CardContent className="flex flex-col gap-1 p-4">
                    <p className="font-medium">{event.title}</p>
                    <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <CalendarIcon className="size-3.5" />
                        {formatEventDateTime(event.event_datetime)}
                      </span>
                      {event.location && (
                        <span className="flex items-center gap-1">
                          <MapPinIcon className="size-3.5" />
                          {event.location}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* 관리 메뉴 */}
      <nav className="flex flex-col gap-2">
        <Link href={`/groups/${groupId}/members`} className="text-sm underline">
          가입 승인 관리
        </Link>
        <Link
          href={`/groups/${groupId}/announcements`}
          className="text-sm underline"
        >
          공지
        </Link>
      </nav>
    </div>
  );
}

export default function GroupDetailPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <Suspense>
        <GroupDetailContent params={params} />
      </Suspense>
    </div>
  );
}
