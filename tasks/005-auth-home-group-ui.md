# Task 005: 인증·홈·모임 관리 페이지 UI 완성 (더미)

## 개요

Task 004에서 준비한 디자인 토큰(`lib/mock/design-tokens.ts`)과 더미 데이터(`lib/mock/*`)를 사용해 로그인, 홈, 모임 생성/수정/상세 화면을 실제 UI로 완성한다.

- 관련 기능 ID: F011(로그인), F002(홈), F001(모임 생성·수정·상세), F003(가입 신청 진입)
- 관련 문서: `docs/PRD_events.md`, `docs/ROADMAP_event.md` (Phase 2)
- 실제 Supabase 인증/저장 로직은 다루지 않는다. 폼 제출은 클라이언트 상태와 `console.log`/`toast()`로 시뮬레이션한다. 실제 Server Action 연동은 **Phase 3 Task 009~010**에서 구현한다.

## 고수준 명세

1. **로그인 UI (F011)**
   - 기존 `components/login-form.tsx`(스타터킷 산출물, 영문 레이블, 실제 Supabase 호출)는 직접 재사용하지 않는다.
   - Card/Input/Label/Button 레이아웃과 에러 표시 스타일(`text-sm text-red-500`)만 패턴으로 참고해 한글 톤(이메일/비밀번호/로그인)의 새 컴포넌트를 `app/auth/login/login-form-kr.tsx`(페이지 전용)로 작성한다.
   - Google 로그인 버튼 UI를 포함하되 실제 OAuth 호출은 하지 않고 콘솔 로그로 대체한다.

2. **홈 (F002, `app/(main)/page.tsx`)**
   - `getMockApprovedMembershipsByProfileId(MOCK_CURRENT_PROFILE_ID)`로 내가 승인된 상태로 가입한 모임을 구하고, `getMockGroupById`로 그룹 정보를 조회해 카드 목록으로 렌더링한다.
   - 각 카드에 `GROUP_TYPE_COLORS`/`GROUP_TYPE_ICONS`로 유형 아이콘·배지를 표시하고, `getMockEventsByGroupId`로 계산한 다가오는 예정 회차 요약을 보여준다.
   - 모임 유형(전체/스터디/골프/친목) 필터 탭을 제공한다(클라이언트 상태, `home-group-list.tsx`).
   - "모임 만들기" 버튼(`/groups/new`로 이동)을 배치한다.
   - 알림 배지는 기존 `app/(main)/layout.tsx`의 하단 네비게이션 배지 슬롯(`hasBadge` 하드코딩)을 `getMockUnreadNotificationCount(MOCK_CURRENT_PROFILE_ID)` 실제 카운트 기반으로 교체해 연결한다(0건이면 배지 숨김).
   - `Date.now()`를 사용하는 "다가오는 일정" 계산은 `cacheComponents` 실험 옵션 하에서 정적 프리렌더와 충돌하므로, 컨텐츠를 별도 async 컴포넌트로 분리하고 `connection()` + `Suspense`로 감쌌다.

3. **모임 생성/수정 (F001, `groups/new`, `groups/[groupId]/edit`)**
   - `lib/schemas/group-schema.ts`의 `groupSchema`(필드: `name`/`type`/`description` 3개)를 `react-hook-form` + `zodResolver`로 사용하는 공용 폼 `components/group-form.tsx`를 작성해 생성/수정 페이지에서 재사용한다.
   - 장소·정원·반복 규칙은 이 스키마 소관이 아니므로(Event 스키마 영역) 폼에 포함하지 않는다.
   - 모임 유형 선택은 `Select` 컴포넌트로 구성하고 `GROUP_TYPE_LABELS`로 한글 표시한다.
   - 제출은 실제 저장 없이 `console.log` + `sonner`의 `toast.success()`로 시뮬레이션한다.
   - 모임 생성 완료 후에는 폼 대신 완료 화면(`group-create-flow.tsx`)으로 전환해 `mockInviteLinks`에서 group-01의 초대 코드를 예시로 보여주고 복사 버튼을 제공한다(실제로는 생성된 모임의 코드를 받아야 하지만 Phase 2 더미 단계이므로 고정 예시로 시뮬레이션).
   - 모임 수정 폼은 기존 모임 값을 기본값으로 채우고, 제출 시 모임 상세로 이동한다.

4. **모임 상세 (F001/F003, `groups/[groupId]/page.tsx`)**
   - 기존 `GroupDetailContent`(Suspense로 params 사용) 패턴을 유지한다.
   - `getMockGroupById`로 기본정보(이름/유형/설명/멤버 수)를, `getMockEventsByGroupId`로 예정 회차 목록을, `getMockMembersByGroupId`(approved만 필터링)로 멤버 아바타 미리보기를 표시한다.
   - 가입 신청 버튼(`join-request-button.tsx`, 클라이언트 컴포넌트)은 `getMockMemberByGroupAndProfile(groupId, MOCK_CURRENT_PROFILE_ID)`의 상태에 따라 분기한다: 미가입/rejected → "가입 신청"(클릭 시 requested로 전환), requested → "승인 대기 중"(비활성), approved → 버튼 대신 안내 문구. 모임 owner는 이미 멤버이므로 버튼 자체를 노출하지 않는다.
   - 기존 `groups/[groupId]/layout.tsx`의 탭 네비게이션(일정정보/가입승인관리/공지)은 수정하지 않고 그 children만 채웠다.

## 관련 파일

| 파일                                                                               | 상태      | 설명                                                       |
| ---------------------------------------------------------------------------------- | --------- | ---------------------------------------------------------- |
| `app/auth/login/login-form-kr.tsx`                                                 | CREATE    | 한글 톤 로그인 폼 (페이지 전용)                            |
| `app/auth/login/page.tsx`                                                          | MODIFY    | 새 로그인 폼 컴포넌트로 교체                               |
| `app/(main)/layout.tsx`                                                            | MODIFY    | 알림 배지를 `getMockUnreadNotificationCount` 기반으로 연결 |
| `app/(main)/page.tsx`                                                              | MODIFY    | 홈 화면을 더미 모임 카드 목록으로 교체                     |
| `app/(main)/home-group-list.tsx`                                                   | CREATE    | 홈 화면 유형 필터 + 모임 카드 목록 (클라이언트 컴포넌트)   |
| `components/group-form.tsx`                                                        | CREATE    | 모임 생성/수정 공용 폼 (react-hook-form + zodResolver)     |
| `app/(main)/groups/new/page.tsx`                                                   | MODIFY    | 모임 생성 페이지                                           |
| `app/(main)/groups/new/group-create-flow.tsx`                                      | CREATE    | 생성 폼 ↔ 완료(초대 코드) 화면 전환                        |
| `app/(main)/groups/[groupId]/edit/page.tsx`                                        | MODIFY    | 모임 수정 페이지 (기존 그룹 조회 후 notFound 처리)         |
| `app/(main)/groups/[groupId]/edit/group-edit-form.tsx`                             | CREATE    | 수정 폼 + 제출 후 상세로 이동                              |
| `app/(main)/groups/[groupId]/page.tsx`                                             | MODIFY    | 모임 상세 (기본정보/멤버/예정 회차/가입 신청)              |
| `app/(main)/groups/[groupId]/join-request-button.tsx`                              | CREATE    | 가입 상태별 버튼 분기 (클라이언트 컴포넌트)                |
| `lib/schemas/group-schema.ts`                                                      | REFERENCE | 모임 생성/수정 폼 Zod 스키마                               |
| `lib/mock/groups.ts`, `members.ts`, `events.ts`, `notifications.ts`, `profiles.ts` | REFERENCE | Task 004 더미 데이터                                       |

## 수락 기준

- [x] `npm run lint`, `npm run build`가 모두 통과한다.
- [x] 홈에서 더미 모임 카드가 유형별로 필터링되고 클릭 시 모임 상세로 이동한다.
- [x] 모임 생성/수정 폼이 `groupSchema` 검증(빈 이름, 유형 미선택 등)을 클라이언트에서 수행하며 제출 시 에러 없이 시뮬레이션 동작한다.
- [x] 모임 상세에서 가입 상태별로 버튼 텍스트/활성화가 달라진다(미가입 → 가입 신청, requested → 승인 대기 중 비활성, approved → 버튼 미노출, owner → 버튼 미노출 + 수정 버튼 노출).
- [x] 360~430px 너비에서 레이아웃 깨짐이 없다(375px 뷰포트로 Playwright 검증).

## 구현 단계

1. `app/auth/login/login-form-kr.tsx` 작성 후 `app/auth/login/page.tsx`에서 교체
2. `app/(main)/layout.tsx`의 알림 배지를 `getMockUnreadNotificationCount` 실제 카운트로 연결
3. `app/(main)/home-group-list.tsx`(필터+카드 클라이언트 컴포넌트) 작성 후 `app/(main)/page.tsx`에서 서버 컴포넌트로 데이터 조합, `connection()`+`Suspense`로 동적 렌더링 처리
4. `components/group-form.tsx`(공용 폼) 작성
5. `app/(main)/groups/new/group-create-flow.tsx`(생성 완료 후 초대 코드 화면) 작성 후 `groups/new/page.tsx` 교체
6. `app/(main)/groups/[groupId]/edit/group-edit-form.tsx` 작성 후 `groups/[groupId]/edit/page.tsx`에서 기존 그룹 조회 + notFound 처리
7. `app/(main)/groups/[groupId]/join-request-button.tsx`(가입 상태별 버튼) 작성 후 `groups/[groupId]/page.tsx`에서 기본정보/멤버/예정 회차와 함께 조합
8. `npm run lint` → `npm run build` 순으로 검증
9. Playwright MCP로 375px 뷰포트에서 홈/모임 상세(owner·미가입 케이스)/모임 생성(검증 에러·성공)/모임 수정 화면 수동 확인 (인증 가드 우회를 위해 env var 없이 임시 dev 서버로 검증, `.env.local`은 수정하지 않음)

## 테스트 체크리스트 (Playwright MCP, 수동 확인 완료)

- [x] 홈(`/`): group-01/02/03 카드가 다가오는 일정순으로 표시되고, 알림함 아이콘에 빨간 배지가 표시된다.
- [x] 홈: "스터디" 필터 탭 클릭 시 group-01만 남는다.
- [x] 모임 상세(`/groups/group-01`, owner): 가입 신청 버튼 없이 "수정" 버튼, 멤버 아바타 3명, 예정 회차 카드가 표시된다.
- [x] 모임 상세(`/groups/group-04`, 미가입): "가입 신청" 버튼이 활성 상태로 노출되고, 클릭 시 "승인 대기 중" 비활성 버튼으로 전환되며 toast가 표시된다.
- [x] 모임 생성(`/groups/new`): 빈 값 제출 시 "모임 이름을 입력해주세요.", "모임 유형을 선택해주세요." 에러가 표시된다.
- [x] 모임 생성: 이름+유형 입력 후 제출 시 완료 화면과 초대 코드(HIKE2026)가 표시된다.
- [x] 모임 수정(`/groups/group-01/edit`): 기존 이름/유형/소개가 폼에 미리 채워져 있다.

## 참고

- 실제 Supabase 인증 연동이 없어 정상 로그인 상태에서는 `proxy.ts` 인증 가드에 의해 `/groups/*` 등 보호 경로가 `/auth/login`으로 리다이렉트된다. 위 Playwright 검증은 이 Task 범위(UI 골격) 확인을 위해 환경 변수를 비운 임시 dev 서버로 인증 체크를 우회했으며, `.env.local` 파일 자체는 수정하지 않았다. 실제 로그인 연동은 Phase 3 Task 009~010에서 진행한다.
- `docs/ROADMAP_event.md`의 Task 005 완료 표시는 이 문서 작성자가 아닌 사용자 검토 후 별도로 처리한다.
