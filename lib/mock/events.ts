import type { Event, EventParticipant } from "@/lib/types/domain";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";

/**
 * 회차(Event) 더미 데이터
 * - status: "scheduled"(예정) | "completed"(종료) 문자열을 사용 (도메인 타입은 string으로 정의되어 있음)
 * - event-01, event-02는 group-01(등산 스터디)의 예정/완료 회차 각각을 표현
 */
export const mockEvents: Event[] = [
  // group-01: 주말 등산 스터디
  {
    id: "event-01",
    group_id: "group-01",
    title: "8월 첫째주 북한산 등반",
    event_datetime: "2026-08-01T07:00:00+09:00",
    location: "북한산성 입구",
    capacity: 10,
    recurrence_rule: "매주 토요일",
    recurrence_end_date: "2026-12-26",
    status: "scheduled",
  },
  {
    id: "event-02",
    group_id: "group-01",
    title: "7월 넷째주 관악산 등반",
    event_datetime: "2026-07-25T07:00:00+09:00",
    location: "관악산 서울대 입구",
    capacity: 10,
    recurrence_rule: "매주 토요일",
    recurrence_end_date: "2026-12-26",
    status: "completed",
  },

  // group-02: 강남 주말 골프 모임
  {
    id: "event-03",
    group_id: "group-02",
    title: "8월 첫째주 라운딩",
    event_datetime: "2026-08-02T06:30:00+09:00",
    location: "레이크사이드 CC",
    capacity: 4,
    recurrence_rule: "격주 일요일",
    recurrence_end_date: "2026-11-29",
    status: "scheduled",
  },
  {
    id: "event-04",
    group_id: "group-02",
    title: "7월 셋째주 라운딩",
    event_datetime: "2026-07-19T06:30:00+09:00",
    location: "남서울 CC",
    capacity: 4,
    recurrence_rule: "격주 일요일",
    recurrence_end_date: "2026-11-29",
    status: "completed",
  },

  // group-03: 동네 친목 저녁 모임
  {
    id: "event-05",
    group_id: "group-03",
    title: "8월 정기 모임",
    event_datetime: "2026-08-08T18:30:00+09:00",
    location: "역삼동 이자카야",
    capacity: 8,
    recurrence_rule: "매월 둘째주 토요일",
    recurrence_end_date: null,
    status: "scheduled",
  },

  // group-04: 프론트엔드 스터디 그룹
  {
    id: "event-06",
    group_id: "group-04",
    title: "React Server Components 스터디",
    event_datetime: "2026-07-30T20:00:00+09:00",
    location: "온라인(Zoom)",
    capacity: null,
    recurrence_rule: "매주 목요일",
    recurrence_end_date: "2026-09-30",
    status: "scheduled",
  },
];

/**
 * 회차별 참석/출석 더미 데이터
 * - rsvp: 참석 의사표시("attending"/"not_attending"/null=미응답)
 * - attendance: 실제 출석 결과("attended"/"no_show"/null=아직 체크 전)
 */
export const mockEventParticipants: EventParticipant[] = [
  // event-01 (예정 회차) - RSVP만 존재, 출석은 아직 null
  {
    id: "participant-01",
    event_id: "event-01",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    rsvp: "attending",
    attendance: null,
  },
  {
    id: "participant-02",
    event_id: "event-01",
    profile_id: "profile-02",
    rsvp: "attending",
    attendance: null,
  },
  {
    id: "participant-03",
    event_id: "event-01",
    profile_id: "profile-03",
    rsvp: "not_attending",
    attendance: null,
  },

  // event-02 (완료 회차) - 출석 체크까지 완료된 상태
  {
    id: "participant-04",
    event_id: "event-02",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    rsvp: "attending",
    attendance: "attended",
  },
  {
    id: "participant-05",
    event_id: "event-02",
    profile_id: "profile-02",
    rsvp: "attending",
    attendance: "attended",
  },
  {
    id: "participant-06",
    event_id: "event-02",
    profile_id: "profile-03",
    rsvp: "attending",
    attendance: "no_show",
  },

  // event-03 (예정 회차)
  {
    id: "participant-07",
    event_id: "event-03",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    rsvp: "attending",
    attendance: null,
  },
  {
    id: "participant-08",
    event_id: "event-03",
    profile_id: "profile-06",
    rsvp: "attending",
    attendance: null,
  },

  // event-04 (완료 회차)
  {
    id: "participant-09",
    event_id: "event-04",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    rsvp: "attending",
    attendance: "attended",
  },
  {
    id: "participant-10",
    event_id: "event-04",
    profile_id: "profile-06",
    rsvp: "attending",
    attendance: "attended",
  },
  {
    id: "participant-11",
    event_id: "event-04",
    profile_id: "profile-07",
    rsvp: "attending",
    attendance: "attended",
  },
];

/** group_id로 회차 목록 조회 (최신순 정렬은 호출부에서 처리) */
export function getMockEventsByGroupId(groupId: string): Event[] {
  return mockEvents.filter((event) => event.group_id === groupId);
}

/** ID로 회차 단건 조회 */
export function getMockEventById(eventId: string): Event | undefined {
  return mockEvents.find((event) => event.id === eventId);
}

/** event_id로 참석/출석 목록 조회 */
export function getMockParticipantsByEventId(
  eventId: string
): EventParticipant[] {
  return mockEventParticipants.filter(
    (participant) => participant.event_id === eventId
  );
}

/** event_id + profile_id로 특정 사용자의 참석/출석 정보 조회 */
export function getMockParticipantByEventAndProfile(
  eventId: string,
  profileId: string
): EventParticipant | undefined {
  return mockEventParticipants.find(
    (participant) =>
      participant.event_id === eventId && participant.profile_id === profileId
  );
}
