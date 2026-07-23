import type { Notification } from "@/lib/types/domain";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";

/**
 * 인앱 알림 더미 데이터 (recipient_id 기준)
 * - related_id는 알림 유형에 따라 group_id/announcement_id/settlement_id 등을 가리킨다
 * - 최신순(created_at 내림차순) 정렬은 호출부에서 처리
 */
export const mockNotifications: Notification[] = [
  {
    id: "notification-01",
    recipient_id: MOCK_CURRENT_PROFILE_ID,
    type: "settlement_request",
    related_id: "settlement-01",
    is_read: false,
    created_at: "2026-07-25T20:05:00+09:00",
  },
  {
    id: "notification-02",
    recipient_id: MOCK_CURRENT_PROFILE_ID,
    type: "announcement",
    related_id: "announcement-03",
    is_read: false,
    created_at: "2026-07-22T15:01:00+09:00",
  },
  {
    id: "notification-03",
    recipient_id: MOCK_CURRENT_PROFILE_ID,
    type: "join_approved",
    related_id: "group-04",
    is_read: true,
    created_at: "2026-05-23T10:00:00+09:00",
  },
  {
    id: "notification-04",
    recipient_id: MOCK_CURRENT_PROFILE_ID,
    type: "announcement",
    related_id: "announcement-01",
    is_read: true,
    created_at: "2026-07-20T09:01:00+09:00",
  },
  {
    id: "notification-05",
    recipient_id: MOCK_CURRENT_PROFILE_ID,
    type: "settlement_request",
    related_id: "settlement-02",
    is_read: true,
    created_at: "2026-07-19T21:05:00+09:00",
  },
];

/** recipient_id로 알림 목록 조회 */
export function getMockNotificationsByRecipientId(
  recipientId: string
): Notification[] {
  return mockNotifications.filter(
    (notification) => notification.recipient_id === recipientId
  );
}

/** recipient_id로 안읽은 알림 개수 조회 (알림 배지용) */
export function getMockUnreadNotificationCount(recipientId: string): number {
  return mockNotifications.filter(
    (notification) =>
      notification.recipient_id === recipientId && !notification.is_read
  ).length;
}
