# Task 007: 정산·알림·마이페이지 UI 완성 (더미)

## 개요

Phase 2의 마지막 Task. 정산 등록·현황·이력, 알림함, 마이페이지 화면을 더미 데이터로 완성하고 Phase 2 전체 페이지의 반응형/모바일 최적화를 최종 검증한다.

- 관련 기능 ID: F008/F009/F012(정산 등록·현황·이력), F010(알림함), F005/F013/F015(마이페이지)
- 관련 문서: `docs/PRD_events.md`, `docs/ROADMAP_event.md` (Phase 2)
- 정산은 구조·디자인까지만 다룬다. 화면에 표시되는 균등 분담 금액은 **표시용 미리보기**일 뿐 검증된 비즈니스 로직이 아니며, 실제 계산·저장·API 연동은 Phase 5 Task 019에서 재구현한다.

## 고수준 명세

1. **정산 등록 (F008, `events/[eventId]/settlements/new`)**
   - 비용 항목을 배열 상태(`useState<CostItem[]>`)로 다중 입력/추가/삭제한다.
   - 총액은 항목 합산으로, 인당 금액은 `getMockParticipantsByEventId`의 `attendance === "attended"` 인원 수 기준 `Math.ceil(총액 / 인원수)`로 계산해 미리보기 표시한다.
   - 계좌정보 입력 후 "정산 요청 발송" 클릭 시 `settlement-01` 정산 현황 페이지로 이동한다(더미 라우팅).
   - 정산은 `completed` 상태 회차에서만 접근 가능하도록 `notFound()` 가드를 둔다.

2. **정산 현황 (F009, `events/[eventId]/settlements/[settlementId]`)**
   - 내 분담액/계좌정보/상태 배지를 표시하고, `requested` 상태일 때만 "입금 완료" 버튼을 노출한다(참여자 자기 신고).
   - 방장에게는 참여자별 목록과 `paid_reported` 상태에 대한 "입금 확인" 버튼을 제공한다.
   - 상태 배지 색상은 Task 004의 `SETTLEMENT_SHARE_STATUS_COLORS`를 재사용한다.

3. **정산 이력 목록/상세 (F012, `settlements/history`, `settlements/history/[settlementId]`)**
   - 목록은 전체 정산을 최신순으로 정렬해 총액·인당 금액·완료율(`getMockSettlementCompletionRate`)을 `Progress` 바와 함께 카드로 표시한다.
   - 카드 클릭 시 상세 페이지로 이동해 참여자별 내역을 노출한다.

4. **알림함 (F010, `notifications`)**
   - `getMockNotificationsByRecipientId`로 조회한 알림을 최신순 정렬하고, `NotificationType`별 아이콘(가입승인/공지/정산요청/방장위임)과 읽음/안읽음(투명도+점 배지)을 구분한다.
   - 클릭 시 알림 유형에 따라 관련 리소스로 이동하며, 클라이언트 상태로 읽음 처리한다.

5. **마이페이지 (F005/F013/F015, `me`)**
   - 프로필 수정 폼은 자체 정의한 간단 Zod 스키마(`name` 필수, `phone` 선택)로 검증한다.
   - 노쇼 이력은 `mockEventParticipants`에서 현재 사용자의 `attendance === "no_show"` 레코드를 집계해 표시한다.
   - 모임 탈퇴 버튼은 승인된 가입 모임마다 하나씩 노출되며, 방장인 모임은 F015에 따라 "다음 참석 예정자에게 자동 위임" 안내를 확인 다이얼로그에 표시한다. 다음 방장 후보는 예정 회차 중 가장 이른 회차의 `rsvp="attending"` 참여자(본인 제외)로 계산한다.

## 관련 파일

| 파일                                                                                                 | 상태      | 설명                                                                             |
| ---------------------------------------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------- |
| `app/(main)/groups/[groupId]/events/[eventId]/settlements/new/page.tsx`                              | MODIFY    | 정산 등록 서버 컴포넌트(데이터 조회 + 가드)                                      |
| `app/(main)/groups/[groupId]/events/[eventId]/settlements/new/settlement-new-form.tsx`               | CREATE    | 비용 항목 다중 입력 + 분담 미리보기 클라이언트 로직                              |
| `app/(main)/groups/[groupId]/events/[eventId]/settlements/[settlementId]/page.tsx`                   | MODIFY    | 정산 현황 서버 컴포넌트                                                          |
| `app/(main)/groups/[groupId]/events/[eventId]/settlements/[settlementId]/settlement-status-view.tsx` | CREATE    | 입금 완료/확인 클라이언트 로직                                                   |
| `app/(main)/settlements/history/page.tsx`                                                            | MODIFY    | 정산 이력 목록(완료율 Progress)                                                  |
| `app/(main)/settlements/history/[settlementId]/page.tsx`                                             | MODIFY    | 정산 이력 상세                                                                   |
| `app/(main)/notifications/page.tsx`                                                                  | MODIFY    | 알림함 서버 컴포넌트                                                             |
| `app/(main)/notifications/notifications-list.tsx`                                                    | CREATE    | 알림 목록 + 읽음 처리 클라이언트 로직                                            |
| `app/(main)/me/page.tsx`                                                                             | MODIFY    | 마이페이지 서버 컴포넌트(프로필/노쇼/탈퇴 데이터 조합, F015 다음 방장 후보 계산) |
| `app/(main)/me/profile-editor.tsx`                                                                   | CREATE    | 프로필 수정 폼                                                                   |
| `app/(main)/me/group-leave-button.tsx`                                                               | CREATE    | 모임 탈퇴 확인 다이얼로그(F015 안내 포함)                                        |
| `lib/mock/settlements.ts`, `notifications.ts`, `events.ts`, `members.ts`, `groups.ts`, `profiles.ts` | REFERENCE | Task 004 더미 데이터                                                             |

## 수락 기준

- [x] `npm run lint`, `npm run build`가 모두 통과한다.
- [x] 정산 등록에서 비용 항목 추가/삭제와 합계·분담 미리보기가 정상 표시된다.
- [x] 정산 현황/이력 화면 간 이동이 링크로 연결된다.
- [x] 알림함에서 유형별 아이콘과 읽음/안읽음 스타일이 구분되고 클릭 시 해당 리소스로 이동한다.
- [x] 마이페이지에서 노쇼 이력이 mock 데이터 기준으로 집계 표시되고, 방장 모임 탈퇴 시 F015 자동 위임 대상이 정확히 계산되어 안내된다.
- [x] Task 004~007에서 작업한 전체 페이지가 400px 뷰포트에서 가로 스크롤이나 겹침 없이 표시된다.

## 구현 단계

1. `settlement-new-form.tsx` 작성(비용 항목 배열 상태 + 분담 미리보기) 후 `settlements/new/page.tsx`를 서버 컴포넌트로 교체
2. `settlement-status-view.tsx` 작성(입금 완료/확인 상태 전환) 후 `settlements/[settlementId]/page.tsx` 교체
3. `settlements/history/page.tsx`, `settlements/history/[settlementId]/page.tsx`를 mock 데이터 조회로 교체(Progress 컴포넌트 활용)
4. `notifications-list.tsx` 작성(유형별 아이콘/읽음 처리/리소스 링크) 후 `notifications/page.tsx` 교체
5. `profile-editor.tsx`, `group-leave-button.tsx`(F015 자동 위임 대상 계산 포함) 작성 후 `me/page.tsx`를 서버 컴포넌트로 교체
6. `npm run lint` → `npm run build` 순으로 검증
7. Chrome 브라우저 자동화로 400px 뷰포트에서 정산 등록→현황→이력, 알림함, 마이페이지(프로필/노쇼/탈퇴) 전체 플로우 수동 확인 (인증 가드 우회를 위해 env var 없이 임시 dev 서버로 검증, `.env.local`은 수정하지 않음)

## 테스트 체크리스트 (Chrome 브라우저 자동화, 400px 뷰포트, 수동 확인 완료)

- [x] 정산 등록(`/groups/group-01/events/event-02/settlements/new`): 항목명 "간식비"/금액 60000 입력 시 총액 60,000원, 출석 확정 2명 기준 인당 30,000원이 정확히 계산되고, 계좌정보 입력 후 발송 시 `settlement-01` 현황 페이지로 이동한다.
- [x] 정산 현황(`/groups/group-01/events/event-02/settlements/settlement-01`): 내 분담액(확인 완료 배지)과 참여자별 목록(입금확인 중/입금대기)이 표시되고, 방장이 "입금 확인" 클릭 시 해당 참여자 배지가 "확인 완료"로 전환된다.
- [x] 정산 이력(`/settlements/history`): 2건의 정산이 완료율(33%/100%) Progress 바와 함께 표시되고, 상세(`/settlements/history/settlement-01`)에서 참여자별 내역이 동일하게 반영된다.
- [x] 알림함(`/notifications`): 5건이 최신순으로 표시되고 안읽은 2건에 빨간 점 배지가 있다. "정산 요청" 알림 클릭 시 `/settlements/history`로 이동한다.
- [x] 마이페이지(`/me`): 프로필(김도윤/010-1234-5678), 노쇼 이력 0건, 모임 탈퇴 3건 버튼이 표시된다. "주말 등산 스터디 탈퇴" 클릭 시 "방장 권한은 다음 참석 예정자인 이서연님에게 자동으로 위임됩니다" 안내가 정확히 표시된다(F015 자동 승계 대상 계산 검증).

## 참고

- 정산 균등 분담 계산은 Phase 2 범위에서는 화면 표시용 프리뷰이며, 나머지 인원 처리·저장·검증된 비즈니스 로직은 Phase 5 Task 019에서 재구현한다.
- `docs/ROADMAP_event.md`의 Task 007 완료 표시 및 Phase 2 전체 완료 처리는 이 문서 작성자가 아닌 사용자 검토 후 별도로 처리한다.
