import type { GroupMember } from "@/lib/types/domain";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";

/**
 * 모임 가입(멤버십) 더미 데이터
 * - 각 모임의 owner는 role: "owner", status: "approved"로 항상 포함한다
 * - status: "requested"인 멤버는 가입 승인 관리 화면(F004)의 대기 목록 검증용
 */
export const mockGroupMembers: GroupMember[] = [
  // group-01: 주말 등산 스터디 (owner: profile-01)
  {
    id: "member-01",
    group_id: "group-01",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    role: "owner",
    status: "approved",
    created_at: "2026-04-01T09:00:00+09:00",
  },
  {
    id: "member-02",
    group_id: "group-01",
    profile_id: "profile-02",
    role: "member",
    status: "approved",
    created_at: "2026-04-03T10:00:00+09:00",
  },
  {
    id: "member-03",
    group_id: "group-01",
    profile_id: "profile-03",
    role: "member",
    status: "approved",
    created_at: "2026-04-05T11:00:00+09:00",
  },
  {
    id: "member-04",
    group_id: "group-01",
    profile_id: "profile-04",
    role: "member",
    status: "requested",
    created_at: "2026-07-20T08:00:00+09:00",
  },
  {
    id: "member-05",
    group_id: "group-01",
    profile_id: "profile-05",
    role: "member",
    status: "requested",
    created_at: "2026-07-21T08:00:00+09:00",
  },

  // group-02: 강남 주말 골프 모임 (owner: profile-01)
  {
    id: "member-06",
    group_id: "group-02",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    role: "owner",
    status: "approved",
    created_at: "2026-03-15T09:00:00+09:00",
  },
  {
    id: "member-07",
    group_id: "group-02",
    profile_id: "profile-06",
    role: "member",
    status: "approved",
    created_at: "2026-03-16T09:00:00+09:00",
  },
  {
    id: "member-08",
    group_id: "group-02",
    profile_id: "profile-07",
    role: "member",
    status: "approved",
    created_at: "2026-03-18T09:00:00+09:00",
  },
  {
    id: "member-09",
    group_id: "group-02",
    profile_id: "profile-08",
    role: "member",
    status: "rejected",
    created_at: "2026-03-19T09:00:00+09:00",
  },

  // group-03: 동네 친목 저녁 모임 (owner: profile-03)
  {
    id: "member-10",
    group_id: "group-03",
    profile_id: "profile-03",
    role: "owner",
    status: "approved",
    created_at: "2026-02-10T09:00:00+09:00",
  },
  {
    id: "member-11",
    group_id: "group-03",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    role: "member",
    status: "approved",
    created_at: "2026-02-12T09:00:00+09:00",
  },
  {
    id: "member-12",
    group_id: "group-03",
    profile_id: "profile-04",
    role: "member",
    status: "approved",
    created_at: "2026-02-14T09:00:00+09:00",
  },

  // group-04: 프론트엔드 스터디 그룹 (owner: profile-05)
  {
    id: "member-13",
    group_id: "group-04",
    profile_id: "profile-05",
    role: "owner",
    status: "approved",
    created_at: "2026-05-20T09:00:00+09:00",
  },
  {
    id: "member-14",
    group_id: "group-04",
    profile_id: "profile-06",
    role: "member",
    status: "approved",
    created_at: "2026-05-22T09:00:00+09:00",
  },
];

/** group_id로 전체 멤버 조회 */
export function getMockMembersByGroupId(groupId: string): GroupMember[] {
  return mockGroupMembers.filter((member) => member.group_id === groupId);
}

/** group_id + status로 필터링한 멤버 조회 (예: 승인 대기 목록) */
export function getMockMembersByGroupIdAndStatus(
  groupId: string,
  status: GroupMember["status"]
): GroupMember[] {
  return mockGroupMembers.filter(
    (member) => member.group_id === groupId && member.status === status
  );
}

/** group_id + profile_id로 특정 사용자의 가입 정보 조회 */
export function getMockMemberByGroupAndProfile(
  groupId: string,
  profileId: string
): GroupMember | undefined {
  return mockGroupMembers.find(
    (member) => member.group_id === groupId && member.profile_id === profileId
  );
}

/** profile_id로 해당 사용자가 속한 승인된 가입 목록 조회 (홈 화면 "내 모임 목록"용) */
export function getMockApprovedMembershipsByProfileId(
  profileId: string
): GroupMember[] {
  return mockGroupMembers.filter(
    (member) => member.profile_id === profileId && member.status === "approved"
  );
}
