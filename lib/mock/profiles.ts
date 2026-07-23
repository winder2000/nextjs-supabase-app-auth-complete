import type { Profile } from "@/lib/types/domain";

/**
 * 사용자 프로필 더미 데이터
 * - id는 "profile-01" 형식으로 통일해 다른 엔티티(GroupMember.profile_id 등)에서 그대로 참조한다
 * - profile-01을 "나(현재 로그인 사용자)"로 가정하고 여러 화면(마이페이지 등)에서 사용한다
 */
export const mockProfiles: Profile[] = [
  {
    id: "profile-01",
    name: "김도윤",
    phone: "010-1234-5678",
    avatar_url: null,
    is_admin: false,
  },
  {
    id: "profile-02",
    name: "이서연",
    phone: "010-2345-6789",
    avatar_url: null,
    is_admin: false,
  },
  {
    id: "profile-03",
    name: "박지훈",
    phone: "010-3456-7890",
    avatar_url: null,
    is_admin: false,
  },
  {
    id: "profile-04",
    name: "최민서",
    phone: "010-4567-8901",
    avatar_url: null,
    is_admin: false,
  },
  {
    id: "profile-05",
    name: "정하은",
    phone: null,
    avatar_url: null,
    is_admin: false,
  },
  {
    id: "profile-06",
    name: "강태윤",
    phone: "010-6789-0123",
    avatar_url: null,
    is_admin: false,
  },
  {
    id: "profile-07",
    name: "윤소율",
    phone: null,
    avatar_url: null,
    is_admin: false,
  },
  {
    id: "profile-08",
    name: "임재현",
    phone: "010-8901-2345",
    avatar_url: null,
    is_admin: true,
  },
];

/** 현재 로그인한 사용자로 가정하는 프로필 ID (모든 mock 화면 공통 기준) */
export const MOCK_CURRENT_PROFILE_ID = "profile-01";

/** ID로 프로필 조회 */
export function getMockProfileById(profileId: string): Profile | undefined {
  return mockProfiles.find((profile) => profile.id === profileId);
}
