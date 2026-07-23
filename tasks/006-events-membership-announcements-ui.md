# Task 006: 회차·가입승인·공지 페이지 UI 완성 (더미)

## 개요

Task 004에서 준비한 디자인 토큰과 더미 데이터를 사용해 가입 승인 관리, 회차 상세/출석 관리, 공지 작성/목록 화면을 실제 UI로 완성한다.

- 관련 기능 ID: F004/F013/F014/F015(가입 승인·멤버 관리·방장 위임), F005(회차 참석/출석), F006/F007(공지 작성·읽음추적)
- 관련 문서: `docs/PRD_events.md`, `docs/ROADMAP_event.md` (Phase 2)
- 승인/거절/강퇴/위임/출석체크/공지작성 버튼은 클라이언트 상태(`useState`) 전환만 구현하고 영속화하지 않는다. 실제 Server Action 연동은 Phase 3 Task 011~013에서 구현한다.

## 고수준 명세

1. **가입 승인 관리 (F004/F013/F014/F015, `groups/[groupId]/members`)**
   - `getMockMembersByGroupId`로 조회한 멤버를 `status`별로 "가입 신청 대기"(requested, 방장 전용 노출)와 "확정 멤버"(approved) 두 섹션으로 분리해 표시한다.
   - 신청자 카드에는 승인 버튼(즉시 처리)과 거절 버튼(`AlertDialog` 확인)을 배치한다.
   - 확정 멤버 카드에는 `Profile.phone` 연락처를 노출하고, 방장은 각 멤버(자기 자신 제외)에 대해 위임 버튼과 강퇴 버튼(둘 다 `AlertDialog` 확인)을 사용할 수 있다.
   - 위임(F015)은 대상 멤버의 `role`을 `owner`로, 기존 방장의 `role`을 `member`로 전환하는 클라이언트 상태 갱신으로 시뮬레이션한다.

2. **회차 상세/출석 관리 (F005, `groups/[groupId]/events/[eventId]`)**
   - `getMockEventById`로 회차 일시·장소를, `getMockParticipantsByEventId`로 참여자 목록을 조회한다.
   - 멤버는 "참석 예정"/"불참" 토글 버튼으로 본인 RSVP를 변경할 수 있다.
   - 방장은 참여자별 "출석 체크"/"노쇼로 변경" 버튼으로 출석 상태를 토글할 수 있다(`isOwner`로 방장/멤버 뷰 분기).
   - 노쇼 인원이 있으면 상단에 카운트 배지를 표시한다.

3. **공지 작성/목록 (F006/F007, `groups/[groupId]/announcements`)**
   - `getMockAnnouncementsByGroupId`로 조회한 공지를 작성일 역순으로 카드 렌더링한다.
   - `react-hook-form` + `zodResolver(announcementSchema)`로 작성 폼을 `Dialog` 안에 구성하고, 제출 시 로컬 상태 맨 앞에 새 공지를 추가한다(작성자는 자동 읽음 처리).
   - 각 공지 카드에는 `getMockReadsByAnnouncementId` 기준 읽음 인원 수 배지를 표시한다.
   - 공지 카드 클릭 시 상세 `Dialog`를 열람하며, 이 시점에 현재 사용자의 읽음 여부를 `true`로 전환하고 읽음 카운트를 갱신한다(F007 읽음 추적 시뮬레이션).

## 관련 파일

| 파일                                                                        | 상태            | 설명                                                |
| --------------------------------------------------------------------------- | --------------- | --------------------------------------------------- |
| `components/ui/alert-dialog.tsx`                                            | CREATE (shadcn) | 승인/거절/강퇴/위임 확인 다이얼로그                 |
| `app/(main)/groups/[groupId]/members/page.tsx`                              | MODIFY          | 가입 승인 관리 서버 컴포넌트(데이터 조회)           |
| `app/(main)/groups/[groupId]/members/members-manager.tsx`                   | CREATE          | 승인/거절/강퇴/위임 클라이언트 로직                 |
| `app/(main)/groups/[groupId]/events/[eventId]/page.tsx`                     | MODIFY          | 회차 상세 서버 컴포넌트(데이터 조회)                |
| `app/(main)/groups/[groupId]/events/[eventId]/event-attendance-manager.tsx` | CREATE          | RSVP 토글 + 출석 체크 클라이언트 로직               |
| `app/(main)/groups/[groupId]/announcements/page.tsx`                        | MODIFY          | 공지 목록 서버 컴포넌트(데이터 조회)                |
| `app/(main)/groups/[groupId]/announcements/announcements-list.tsx`          | CREATE          | 공지 목록 + 상세 열람/읽음 처리 클라이언트 로직     |
| `app/(main)/groups/[groupId]/announcements/announcement-form.tsx`           | CREATE          | 공지 작성 폼(Dialog)                                |
| `lib/mock/design-tokens.ts`                                                 | MODIFY          | `NOTIFICATION_TYPE_LABELS`에 `owner_delegated` 추가 |
| `lib/schemas/announcement-schema.ts`                                        | REFERENCE       | 공지 작성 폼 Zod 스키마                             |
| `lib/mock/members.ts`, `events.ts`, `announcements.ts`                      | REFERENCE       | Task 004 더미 데이터                                |

## 수락 기준

- [x] `npm run lint`, `npm run build`가 모두 통과한다.
- [x] 가입 승인 관리에서 승인 클릭 시 신청 대기 → 확정 멤버로 이동하고, 거절/강퇴는 확인 다이얼로그 후 목록에서 제거된다.
- [x] 방장이 멤버에게 "위임" 클릭 시 확인 다이얼로그 후 방장 역할이 대상 멤버로 이전되고 기존 방장은 일반 멤버로 전환된다(F015).
- [x] 회차 상세에서 RSVP 토글과 출석 체크가 클라이언트 상태로 즉시 반영된다.
- [x] 공지 작성 폼이 `announcementSchema` 검증(빈 제목/내용)을 수행하고, 정상 제출 시 목록 최상단에 새 공지가 추가된다.
- [x] 공지 카드 클릭 시 상세 Dialog가 열리고 읽음 인원 배지가 mock 데이터 기준으로 정확히 표시된다.
- [x] 375px~400px 뷰포트에서 레이아웃 깨짐이 없다(Playwright/Chrome 자동화로 검증).

## 구현 단계

1. `npx shadcn@latest add alert-dialog`로 확인 다이얼로그 컴포넌트 설치(기존 `button.tsx`는 덮어쓰지 않음)
2. `app/(main)/groups/[groupId]/members/members-manager.tsx` 작성 후 `members/page.tsx`를 서버 컴포넌트로 교체(데이터 조회 + 컴포넌트 조합)
3. `app/(main)/groups/[groupId]/events/[eventId]/event-attendance-manager.tsx` 작성 후 `events/[eventId]/page.tsx` 교체
4. `app/(main)/groups/[groupId]/announcements/announcement-form.tsx`(작성 Dialog), `announcements-list.tsx`(목록+상세+읽음 처리) 작성 후 `announcements/page.tsx` 교체
5. `lib/mock/design-tokens.ts`의 `NOTIFICATION_TYPE_LABELS`에 `owner_delegated` 라벨 추가(F015 알림 유형 보완)
6. `npm run lint` → `npm run build` 순으로 검증
7. Chrome 브라우저 자동화로 400px 뷰포트에서 가입 승인 관리(승인/위임)/회차 상세(RSVP/출석)/공지(작성/상세열람) 수동 확인 (인증 가드 우회를 위해 env var 없이 임시 dev 서버로 검증, `.env.local`은 수정하지 않음)

## 테스트 체크리스트 (Chrome 브라우저 자동화, 400px 뷰포트, 수동 확인 완료)

- [x] 가입 승인 관리(`/groups/group-01/members`): 신청 대기 2건("최민서", "정하은") 중 "최민서" 승인 클릭 시 대기 1건으로 줄고 확정 멤버 4명으로 증가, toast 표시.
- [x] 가입 승인 관리: "이서연"에게 위임 클릭 → 확인 다이얼로그 → "위임하기" 클릭 시 "이서연 (방장)"으로 전환되고 "김도윤"은 일반 멤버(위임/강퇴 버튼 노출)로 전환.
- [x] 회차 상세(`/groups/group-01/events/event-01`): "김도윤" 출석 체크 클릭 시 "출석" 배지+"노쇼로 변경" 버튼으로 전환. "불참" 토글 클릭 시 내 참석 의사표시가 즉시 반영.
- [x] 공지(`/groups/group-01/announcements`): 빈 값 제출 시 "공지 제목을 입력해주세요.", "공지 내용을 입력해주세요." 에러 표시. 정상 값 제출 시 목록 최상단에 새 공지(읽음 1명) 추가 및 toast 표시.
- [x] 공지: 기존 공지 카드 클릭 시 상세 Dialog(제목/내용/작성일·읽음 인원)가 열린다.

## 참고

- `docs/ROADMAP_event.md`의 Task 006 완료 표시는 이 문서 작성자가 아닌 사용자 검토 후 별도로 처리한다.
- 이번 Task에서 F015(방장 위임)를 함께 구현한 것은 별도 세션에서 반영된 권한 매트릭스/모임 위임 정책(`docs/PRD_events.md` 참고) 요구사항에 따른 것이다.
