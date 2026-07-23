import type {
  AttendanceStatus,
  GroupType,
  MemberRole,
  MembershipStatus,
  NotificationType,
  RsvpStatus,
  SettlementShareStatus,
} from "./enums";

/** 사용자 프로필 */
export interface Profile {
  id: string;
  name: string;
  phone: string | null;
  avatar_url: string | null;
  /** 전역 관리자 여부(플랫폼 운영 권한: 전체 모임/유저 조회·정지, 신고 처리, 강제 삭제) */
  is_admin: boolean;
}

/** 모임 */
export interface Group {
  id: string;
  name: string;
  type: GroupType;
  description: string | null;
  owner_id: string;
  created_at: string;
}

/** 초대 링크 */
export interface InviteLink {
  id: string;
  group_id: string;
  code: string;
  expires_at: string | null;
  created_by: string;
  created_at: string;
}

/** 모임 가입 (최초 1회 승인 단위) */
export interface GroupMember {
  id: string;
  group_id: string;
  profile_id: string;
  role: MemberRole;
  status: MembershipStatus;
  created_at: string;
}

/** 회차/일정 */
export interface Event {
  id: string;
  group_id: string;
  title: string;
  event_datetime: string;
  location: string | null;
  capacity: number | null;
  recurrence_rule: string | null;
  recurrence_end_date: string | null;
  status: string;
}

/** 회차별 참석·출석 (승인 절차 없음) */
export interface EventParticipant {
  id: string;
  event_id: string;
  profile_id: string;
  rsvp: RsvpStatus | null;
  attendance: AttendanceStatus | null;
}

/** 공지 */
export interface Announcement {
  id: string;
  group_id: string;
  event_id: string | null;
  title: string;
  content: string;
  created_by: string;
  created_at: string;
}

/** 공지 읽음 */
export interface AnnouncementRead {
  id: string;
  announcement_id: string;
  profile_id: string;
  read_at: string;
}

/** 정산 항목 (출석 확정 회차만 생성 가능) */
export interface Settlement {
  id: string;
  event_id: string;
  title: string;
  total_amount: number;
  account_info: string;
  created_at: string;
}

/** 참여자별 균등 분담 */
export interface SettlementShare {
  id: string;
  settlement_id: string;
  profile_id: string;
  share_amount: number;
  status: SettlementShareStatus;
}

/** 인앱 알림 */
export interface Notification {
  id: string;
  recipient_id: string;
  type: NotificationType;
  related_id: string | null;
  is_read: boolean;
  created_at: string;
}
