import type { Announcement, AnnouncementRead } from "@/lib/types/domain";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";

/**
 * 공지 더미 데이터
 * - event_id가 있는 공지는 특정 회차에 종속된 공지(예: 준비물 안내), null이면 모임 전체 공지
 */
export const mockAnnouncements: Announcement[] = [
  {
    id: "announcement-01",
    group_id: "group-01",
    event_id: "event-01",
    title: "8월 첫째주 등반 준비물 안내",
    content:
      "등산화, 여벌 옷, 물 1L 이상을 꼭 챙겨주세요. 우천 시 일정이 연기될 수 있습니다.",
    created_by: MOCK_CURRENT_PROFILE_ID,
    created_at: "2026-07-20T09:00:00+09:00",
  },
  {
    id: "announcement-02",
    group_id: "group-01",
    event_id: null,
    title: "모임 회비 안내",
    content:
      "매 회차 참가비는 회차별 정산으로 진행됩니다. 자세한 내용은 정산 탭을 확인해주세요.",
    created_by: MOCK_CURRENT_PROFILE_ID,
    created_at: "2026-04-02T10:00:00+09:00",
  },
  {
    id: "announcement-03",
    group_id: "group-02",
    event_id: "event-03",
    title: "8월 라운딩 티타임 변경",
    content:
      "티타임이 오전 6시 30분에서 7시로 변경되었습니다. 착오 없으시길 바랍니다.",
    created_by: MOCK_CURRENT_PROFILE_ID,
    created_at: "2026-07-22T15:00:00+09:00",
  },
  {
    id: "announcement-04",
    group_id: "group-03",
    event_id: null,
    title: "8월 모임 장소 변경 안내",
    content:
      "역삼동 이자카야로 장소가 변경되었습니다. 예약은 총무가 진행합니다.",
    created_by: "profile-03",
    created_at: "2026-07-21T11:00:00+09:00",
  },
];

/**
 * 공지 읽음 더미 데이터
 * - announcement-01은 일부만 읽어 "읽음 인원 표시"(F007) UI를 검증할 수 있게 구성
 */
export const mockAnnouncementReads: AnnouncementRead[] = [
  {
    id: "read-01",
    announcement_id: "announcement-01",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    read_at: "2026-07-20T09:05:00+09:00",
  },
  {
    id: "read-02",
    announcement_id: "announcement-01",
    profile_id: "profile-02",
    read_at: "2026-07-20T12:30:00+09:00",
  },
  {
    id: "read-03",
    announcement_id: "announcement-02",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    read_at: "2026-04-02T10:10:00+09:00",
  },
  {
    id: "read-04",
    announcement_id: "announcement-02",
    profile_id: "profile-02",
    read_at: "2026-04-02T11:00:00+09:00",
  },
  {
    id: "read-05",
    announcement_id: "announcement-02",
    profile_id: "profile-03",
    read_at: "2026-04-03T09:00:00+09:00",
  },
];

/** group_id로 공지 목록 조회 (작성일순 정렬은 호출부에서 처리) */
export function getMockAnnouncementsByGroupId(groupId: string): Announcement[] {
  return mockAnnouncements.filter(
    (announcement) => announcement.group_id === groupId
  );
}

/** event_id로 회차 종속 공지 목록 조회 */
export function getMockAnnouncementsByEventId(eventId: string): Announcement[] {
  return mockAnnouncements.filter(
    (announcement) => announcement.event_id === eventId
  );
}

/** ID로 공지 단건 조회 */
export function getMockAnnouncementById(
  announcementId: string
): Announcement | undefined {
  return mockAnnouncements.find(
    (announcement) => announcement.id === announcementId
  );
}

/** announcement_id로 읽음 기록 목록 조회 */
export function getMockReadsByAnnouncementId(
  announcementId: string
): AnnouncementRead[] {
  return mockAnnouncementReads.filter(
    (read) => read.announcement_id === announcementId
  );
}

/** announcement_id + profile_id로 특정 사용자의 읽음 여부 조회 */
export function getMockReadByAnnouncementAndProfile(
  announcementId: string,
  profileId: string
): AnnouncementRead | undefined {
  return mockAnnouncementReads.find(
    (read) =>
      read.announcement_id === announcementId && read.profile_id === profileId
  );
}
