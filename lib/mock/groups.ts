import type { Group, InviteLink } from "@/lib/types/domain";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";

/**
 * 모임 더미 데이터
 * - id는 "group-01" 형식으로 통일
 * - group-01/group-02는 owner_id가 MOCK_CURRENT_PROFILE_ID(나)인 모임으로 설정해
 *   "내가 방장인 모임" 화면 케이스를 검증할 수 있게 한다
 */
export const mockGroups: Group[] = [
  {
    id: "group-01",
    name: "주말 등산 스터디",
    type: "study",
    description:
      "매주 토요일 오전에 모여 등산 코스를 함께 걷고 정보를 나누는 모임입니다.",
    owner_id: MOCK_CURRENT_PROFILE_ID,
    created_at: "2026-04-01T09:00:00+09:00",
  },
  {
    id: "group-02",
    name: "강남 주말 골프 모임",
    type: "golf",
    description:
      "격주 일요일 라운딩을 도는 골프 소모임입니다. 초보자도 환영합니다.",
    owner_id: MOCK_CURRENT_PROFILE_ID,
    created_at: "2026-03-15T09:00:00+09:00",
  },
  {
    id: "group-03",
    name: "동네 친목 저녁 모임",
    type: "social",
    description:
      "월 1회 맛집 탐방과 근황 토크를 나누는 편안한 친목 모임입니다.",
    owner_id: "profile-03",
    created_at: "2026-02-10T09:00:00+09:00",
  },
  {
    id: "group-04",
    name: "프론트엔드 스터디 그룹",
    type: "study",
    description: "React와 Next.js를 함께 공부하고 코드 리뷰를 진행합니다.",
    owner_id: "profile-05",
    created_at: "2026-05-20T09:00:00+09:00",
  },
];

/** 초대 링크 더미 데이터 (모임당 1개, group_id로 연결) */
export const mockInviteLinks: InviteLink[] = [
  {
    id: "invite-01",
    group_id: "group-01",
    code: "HIKE2026",
    expires_at: "2026-12-31T23:59:59+09:00",
    created_by: MOCK_CURRENT_PROFILE_ID,
    created_at: "2026-04-01T09:00:00+09:00",
  },
  {
    id: "invite-02",
    group_id: "group-02",
    code: "GOLF2026",
    expires_at: null,
    created_by: MOCK_CURRENT_PROFILE_ID,
    created_at: "2026-03-15T09:00:00+09:00",
  },
  {
    id: "invite-03",
    group_id: "group-03",
    code: "SOCIAL26",
    expires_at: "2026-09-30T23:59:59+09:00",
    created_by: "profile-03",
    created_at: "2026-02-10T09:00:00+09:00",
  },
  {
    id: "invite-04",
    group_id: "group-04",
    code: "FEDEV26",
    expires_at: null,
    created_by: "profile-05",
    created_at: "2026-05-20T09:00:00+09:00",
  },
];

/** ID로 모임 조회 */
export function getMockGroupById(groupId: string): Group | undefined {
  return mockGroups.find((group) => group.id === groupId);
}

/** owner_id로 내가 방장인 모임 목록 조회 */
export function getMockGroupsByOwnerId(ownerId: string): Group[] {
  return mockGroups.filter((group) => group.owner_id === ownerId);
}

/** group_id로 초대 링크 조회 */
export function getMockInviteLinkByGroupId(
  groupId: string
): InviteLink | undefined {
  return mockInviteLinks.find((invite) => invite.group_id === groupId);
}

/** 초대 코드로 초대 링크 조회 (초대 진입 라우트용) */
export function getMockInviteLinkByCode(code: string): InviteLink | undefined {
  return mockInviteLinks.find((invite) => invite.code === code);
}
