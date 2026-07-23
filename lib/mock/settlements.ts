import type { Settlement, SettlementShare } from "@/lib/types/domain";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";

/**
 * 정산 더미 데이터
 * - 정산은 "출석 확정 회차"에서만 생성 가능하므로 completed 상태인 event(event-02, event-04)에만 연결한다
 * - 실제 균등 분담 계산/API 연동은 Phase 5로 보류 (구조·UI 목업까지만 다룸)
 */
export const mockSettlements: Settlement[] = [
  {
    id: "settlement-01",
    event_id: "event-02",
    title: "7월 넷째주 관악산 등반 정산",
    total_amount: 60000,
    account_info: "국민은행 123456-78-901234 (김도윤)",
    created_at: "2026-07-25T20:00:00+09:00",
  },
  {
    id: "settlement-02",
    event_id: "event-04",
    title: "7월 셋째주 라운딩 정산",
    total_amount: 240000,
    account_info: "신한은행 110-234-567890 (김도윤)",
    created_at: "2026-07-19T21:00:00+09:00",
  },
];

/**
 * 참여자별 균등 분담 더미 데이터
 * - settlement-01: 3명 균등 분담(20,000원씩), 상태별로 다양하게 구성해 정산 현황 화면 검증
 * - settlement-02: 3명 균등 분담(80,000원씩), 전원 confirmed로 "정산 완료" 케이스 구성
 */
export const mockSettlementShares: SettlementShare[] = [
  // settlement-01 (진행 중)
  {
    id: "share-01",
    settlement_id: "settlement-01",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    share_amount: 20000,
    status: "confirmed",
  },
  {
    id: "share-02",
    settlement_id: "settlement-01",
    profile_id: "profile-02",
    share_amount: 20000,
    status: "paid_reported",
  },
  {
    id: "share-03",
    settlement_id: "settlement-01",
    profile_id: "profile-03",
    share_amount: 20000,
    status: "requested",
  },

  // settlement-02 (완료)
  {
    id: "share-04",
    settlement_id: "settlement-02",
    profile_id: MOCK_CURRENT_PROFILE_ID,
    share_amount: 80000,
    status: "confirmed",
  },
  {
    id: "share-05",
    settlement_id: "settlement-02",
    profile_id: "profile-06",
    share_amount: 80000,
    status: "confirmed",
  },
  {
    id: "share-06",
    settlement_id: "settlement-02",
    profile_id: "profile-07",
    share_amount: 80000,
    status: "confirmed",
  },
];

/** event_id로 정산 조회 (회차당 정산은 1건으로 가정) */
export function getMockSettlementByEventId(
  eventId: string
): Settlement | undefined {
  return mockSettlements.find((settlement) => settlement.event_id === eventId);
}

/** ID로 정산 단건 조회 */
export function getMockSettlementById(
  settlementId: string
): Settlement | undefined {
  return mockSettlements.find((settlement) => settlement.id === settlementId);
}

/** settlement_id로 분담 목록 조회 */
export function getMockSharesBySettlementId(
  settlementId: string
): SettlementShare[] {
  return mockSettlementShares.filter(
    (share) => share.settlement_id === settlementId
  );
}

/** settlement_id + profile_id로 특정 사용자의 분담 정보 조회 */
export function getMockShareBySettlementAndProfile(
  settlementId: string,
  profileId: string
): SettlementShare | undefined {
  return mockSettlementShares.find(
    (share) =>
      share.settlement_id === settlementId && share.profile_id === profileId
  );
}

/** settlement_id로 완료율(confirmed 비율, 0~100) 계산 — 정산 이력 목록의 진행률 표시용 */
export function getMockSettlementCompletionRate(settlementId: string): number {
  const shares = getMockSharesBySettlementId(settlementId);
  if (shares.length === 0) return 0;
  const confirmedCount = shares.filter(
    (share) => share.status === "confirmed"
  ).length;
  return Math.round((confirmedCount / shares.length) * 100);
}
