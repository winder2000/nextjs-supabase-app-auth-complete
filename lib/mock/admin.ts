/**
 * 관리자 콘솔(F016) 더미 데이터
 * - 전역 관리자(profiles.is_admin=true)가 보는 화면 전용 목업이며, 일반 사용자 mock(lib/mock/groups.ts 등)과는 별개다
 * - 실제 Supabase 연동은 Task 016-1(관리자 콘솔 구현)에서 진행한다
 */

export interface AdminStat {
  label: string;
  value: string;
  change: string;
  changeType: "up" | "down";
}

export const mockAdminStats: AdminStat[] = [
  {
    label: "총 모임",
    value: "20개",
    change: "+12% 전월 대비",
    changeType: "up",
  },
  {
    label: "총 사용자",
    value: "10명",
    change: "+8% 전월 대비",
    changeType: "up",
  },
  {
    label: "진행 중 회차",
    value: "5개",
    change: "-5% 전월 대비",
    changeType: "down",
  },
  {
    label: "이번 달 신규",
    value: "10개",
    change: "+15% 전월 대비",
    changeType: "up",
  },
];

export interface AdminRecentEvent {
  id: string;
  title: string;
  eventDatetime: string;
  ownerName: string;
  participantCount: number;
  status: "scheduled" | "completed";
}

export const mockAdminRecentEvents: AdminRecentEvent[] = [
  {
    id: "admin-event-01",
    title: "스타트업 창업자 밋업",
    eventDatetime: "2026-10-19T19:10:00+09:00",
    ownerName: "정수아",
    participantCount: 7,
    status: "scheduled",
  },
  {
    id: "admin-event-02",
    title: "코딩 테스트 스터디",
    eventDatetime: "2026-10-16T19:10:00+09:00",
    ownerName: "박준서",
    participantCount: 4,
    status: "scheduled",
  },
  {
    id: "admin-event-03",
    title: "주니어 개발자 취업 준비 모임",
    eventDatetime: "2026-10-24T19:10:00+09:00",
    ownerName: "박준서",
    participantCount: 6,
    status: "scheduled",
  },
];

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  joinedAt: string;
  groupCount: number;
  isAdmin: boolean;
  isSuspended: boolean;
}

export const mockAdminUsers: AdminUser[] = [
  {
    id: "admin-user-01",
    name: "오서준",
    email: "oseojun@example.com",
    joinedAt: "2026-07-20T10:00:00+09:00",
    groupCount: 2,
    isAdmin: false,
    isSuspended: false,
  },
  {
    id: "admin-user-02",
    name: "한예준",
    email: "hanyejun@example.com",
    joinedAt: "2026-07-18T10:00:00+09:00",
    groupCount: 1,
    isAdmin: false,
    isSuspended: false,
  },
  {
    id: "admin-user-03",
    name: "임지민",
    email: "imjimin@example.com",
    joinedAt: "2026-07-15T10:00:00+09:00",
    groupCount: 3,
    isAdmin: false,
    isSuspended: false,
  },
  {
    id: "admin-user-04",
    name: "김도윤",
    email: "kimdoyoon@example.com",
    joinedAt: "2026-04-01T09:00:00+09:00",
    groupCount: 4,
    isAdmin: true,
    isSuspended: false,
  },
  {
    id: "admin-user-05",
    name: "박준서",
    email: "parkjunseo@example.com",
    joinedAt: "2026-05-20T09:00:00+09:00",
    groupCount: 2,
    isAdmin: false,
    isSuspended: true,
  },
];

export interface AdminMonthlyStat {
  month: string;
  newGroups: number;
  newUsers: number;
}

export const mockAdminMonthlyStats: AdminMonthlyStat[] = [
  { month: "5월", newGroups: 8, newUsers: 15 },
  { month: "6월", newGroups: 12, newUsers: 22 },
  { month: "7월", newGroups: 10, newUsers: 18 },
];
