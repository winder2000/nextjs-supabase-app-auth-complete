import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { createClient } from "@/lib/supabase/server";
import { hasEnvVars } from "@/lib/utils";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";
import { getMockApprovedMembershipsByProfileId } from "@/lib/mock/members";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";
import { getMockGroupById, getMockGroupsByOwnerId } from "@/lib/mock/groups";
import {
  getMockEventsByGroupId,
  getMockParticipantsByEventId,
} from "@/lib/mock/events";
import type { Group } from "@/lib/types/domain";
import { MyEventList, type MyEventCardData } from "./my-event-list";
import { LandingPage } from "./landing-page";

function buildEventCards(groups: Group[]): MyEventCardData[] {
  return groups
    .flatMap((group) =>
      getMockEventsByGroupId(group.id).map((event) => ({
        event,
        group,
        participantCount: getMockParticipantsByEventId(event.id).length,
      }))
    )
    .sort(
      (a, b) =>
        new Date(a.event.event_datetime).getTime() -
        new Date(b.event.event_datetime).getTime()
    );
}

/**
 * 다가오는 일정 계산에 현재 시각을 사용하므로 요청마다 동적으로 렌더링해야 한다.
 * cacheComponents 환경에서는 이런 동적 데이터 접근을 Suspense 경계 안에 둬야 하므로
 * 컨텐츠를 별도 async 컴포넌트로 분리한다.
 */
async function HomeEventsContent() {
  await connection();

  // 내가 방장인 모임 (내가 만든 이벤트)
  const ownedGroups = getMockGroupsByOwnerId(MOCK_CURRENT_PROFILE_ID);

  // 참여자로 승인 가입한 모임 (내가 참여한 이벤트, 방장인 모임은 제외)
  const joinedGroups = getMockApprovedMembershipsByProfileId(
    MOCK_CURRENT_PROFILE_ID
  )
    .map((membership) => getMockGroupById(membership.group_id))
    .filter(
      (group): group is Group =>
        group !== undefined && group.owner_id !== MOCK_CURRENT_PROFILE_ID
    );

  const createdEvents = buildEventCards(ownedGroups);
  const joinedEvents = buildEventCards(joinedGroups);

  return (
    <MyEventList createdEvents={createdEvents} joinedEvents={joinedEvents} />
  );
}

function HomeEventsSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-20 w-full" />
    </div>
  );
}

async function isAuthenticated(): Promise<boolean> {
  // env var가 없으면 인증 자체를 건너뛰는 프로젝트 정책(hasEnvVars)을 따라
  // 이 경우에는 항상 로그인된 것으로 간주해 기존 홈 화면을 그대로 노출한다.
  if (!hasEnvVars) return true;

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return data?.claims !== undefined && data?.claims !== null;
}

/**
 * 인증 여부 확인(쿠키 접근)이 동적 데이터 접근이므로, cacheComponents 환경에서
 * 정적 프리렌더와 충돌하지 않도록 이 컴포넌트를 Suspense 경계 안에서만 렌더링한다.
 */
async function HomeContent() {
  if (!(await isAuthenticated())) {
    return <LandingPage />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">내 이벤트</h1>
          <p className="text-sm text-muted-foreground">
            참여하거나 호스팅하는 이벤트를 관리하세요.
          </p>
        </div>
        <Button asChild className={TOUCH_TARGET_MIN_HEIGHT_CLASS}>
          <Link href="/groups/new">모임 만들기</Link>
        </Button>
      </div>

      <Suspense fallback={<HomeEventsSkeleton />}>
        <HomeEventsContent />
      </Suspense>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeEventsSkeleton />}>
      <HomeContent />
    </Suspense>
  );
}
