# 모임 일정관리 앱 개발 로드맵

스터디·골프·친목 모임의 일정 조율·공지·참여자 관리·회비 정산을 카카오톡에 흩어지지 않고 하나의 앱에서 처리한다.

## 개요

모임 일정관리 앱은 5~10명 규모 소모임을 운영하는 방장(총무)과 참여자를 위한 통합 운영 도구로, 다음 핵심 가치를 제공합니다:

- **모임 가입/회차 참여 분리**: 최초 1회 가입 승인 후, 회차마다 별도 신청 없이 참석 의사표시·출석 체크만 반복 (F003/F005)
- **공지 유실 방지**: 공지 작성 및 필독(읽음) 추적으로 "결석자가 공지 못 들었다" 문제 해결 (F006/F007)
- **자동 균등 정산**: 출석 확정 인원 기준 균등 분담 자동 계산 및 입금 상태 트래킹 (F008/F009/F012)
- **인앱 알림**: 가입 승인·공지·정산 요청을 알림함으로 통합 전달 (F010)

> **범위 안내**: 정산(F008/F009/F012)은 라우트·타입·UI 등 구조와 디자인까지는 이번 로드맵에 포함하되, 실제 API 연동·비즈니스 로직 구현(Phase 3)은 보류하고 Phase 4(배포) 완료 후 Phase 5에서 별도로 진행한다. 정산을 제외한 나머지 기능(F001~F007, F010, F011, F013, F014)은 Phase 3에서 실제 구현까지 완료한다. 상세 내용은 [Phase 5: 정산 기능 구현](#phase-5-정산-기능-구현-보류) 참고.

**기술 스택**: Next.js 15 (App Router) · React 19 · TypeScript 5.6+ · TailwindCSS v4 · shadcn/ui · React Hook Form + Zod · Supabase (Auth/PostgreSQL/RLS) · Vercel

**프로젝트 구조 특이사항**: `src/` 디렉토리 없이 루트에 `app/`·`components/`·`lib/`를 둔다. 미들웨어는 `middleware.ts`가 아니라 **`proxy.ts`**이며 세션 갱신 로직은 `lib/supabase/proxy.ts`의 `updateSession`에 있다. Supabase 클라이언트는 `lib/supabase/client.ts`(브라우저)·`lib/supabase/server.ts`(서버)·`lib/supabase/proxy.ts`(미들웨어) 3종으로 분리한다.

## 개발 워크플로우

1. **작업 계획**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - 새로운 작업을 포함하도록 `ROADMAP__events.md` 업데이트
   - 우선순위 작업은 마지막 완료된 작업 다음에 삽입

2. **작업 생성**
   - `/tasks` 디렉토리에 새 작업 파일 생성 (명명 형식: `XXX-description.md`)
   - 고수준 명세서, 관련 파일, 관련 PRD 기능 ID(F00X), 수락 기준, 구현 단계 포함
   - **API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함 (Playwright MCP 테스트 시나리오 작성)**
   - 예시를 위해 마지막 완료된 작업 참조 (예: 현재가 `012`면 `011`, `010` 참조). 초기 상태 샘플은 `000-sample.md` 참조

3. **작업 구현**
   - 작업 파일의 명세서를 따름
   - 기능과 기능성 구현
   - **API 연동 및 비즈니스 로직 구현 시 Playwright MCP로 테스트 수행 필수**
   - 각 단계 후 작업 파일 내 단계 진행 상황 업데이트
   - 구현 완료 후 Playwright MCP를 사용한 E2E 테스트 실행
   - 테스트 통과 확인 후 다음 단계로 진행
   - 각 단계 완료 후 중단하고 추가 지시를 기다림
   - 코드 변경 검증은 `npm run lint`와 `npm run build`로 수행 (테스트 스크립트 없음)

4. **로드맵 업데이트**
   - 로드맵에서 완료된 작업을 ✅로 표시

---

## 개발 단계

### Phase 1: 애플리케이션 골격 구축

전체 라우트 구조·빈 페이지·타입 정의까지 애플리케이션의 화면 골격과 데이터 계약을 먼저 완성한다. 이 Phase에서는 화면의 뼈대와 PRD 기반 타입만 세우며, 실제 데이터베이스(Supabase 마이그레이션·RLS)는 Phase 2에서 더미 데이터로 UI를 완성한 뒤 그 결과를 반영해 Phase 3에서 적용한다. 화면에서 실제 데이터를 연동해 조회·저장하는 로직도 Phase 3에서 구현한다.

- **Task 001: 프로젝트 라우트 구조 및 빈 페이지 골격 생성** - ✅ 완료
  - 관련 기능: F001~F014 (전체 페이지 골격)
  - Next.js App Router 기반 전체 라우트 구조를 루트 `app/` 하위에 생성 (`src/` 미사용)
    - `app/(auth)/auth/login` — 로그인 페이지 (F011) — 기존 `app/auth/login` 경로를 그대로 유지(중복 이동 실익 없음)
    - `app/(main)/page.tsx` — 홈/내 모임 목록 (F002)
    - `app/(main)/groups/new` — 모임 생성 (F001)
    - `app/(main)/groups/[groupId]` — 모임 상세 (F001/F003)
    - `app/(main)/groups/[groupId]/edit` — 모임 수정 (F001)
    - `app/(main)/groups/[groupId]/members` — 가입 승인 관리 (F004/F013/F014)
    - `app/(main)/groups/[groupId]/events/[eventId]` — 회차 상세/출석 관리 (F005)
    - `app/(main)/groups/[groupId]/announcements` — 공지 작성/목록 (F006/F007)
    - `app/(main)/groups/[groupId]/events/[eventId]/settlements/new` — 정산 등록(회차별) (F008)
    - `app/(main)/groups/[groupId]/events/[eventId]/settlements/[settlementId]` — 정산 현황(회차별) (F009)
    - `app/(main)/settlements/history` — 정산 이력 목록 (F012)
    - `app/(main)/settlements/history/[settlementId]` — 정산 이력 상세 (F012)
    - `app/(main)/notifications` — 알림함 (F010)
    - `app/(main)/me` — 마이페이지 (F005/F013)
    - `app/invite/[code]` — 초대 링크 진입 (F003)
  - 모든 페이지를 최소 마크업의 빈 껍데기(placeholder)로 생성
  - 각 페이지의 진입/이동 흐름을 링크로 연결해 전체 앱 플로우를 초기부터 체험 가능하게 구성
  - 정산 라우트/화면은 구조·디자인 단계까지는 포함하되, 실제 데이터 연동(Phase 3)은 보류 — [Phase 5: 정산 기능 구현](#phase-5-정산-기능-구현-보류) 참고
  - See: 기존 `app/page.tsx`(스타터킷 랜딩)는 삭제하고 `app/(main)/page.tsx`(홈)로 대체(`/` 라우트 중복 회피). `cacheComponents: true` 설정으로 인해 `params`를 사용하는 9개 동적 라우트 페이지는 `<Suspense>` 경계로 감싸 구현.

- **Task 002: 공통 레이아웃 및 내비게이션 골격 구현** - ✅ 완료
  - 관련 기능: F002/F010 (공통 진입 UI)
  - 루트 레이아웃(`app/layout.tsx`) 및 `(main)` 그룹 레이아웃 골격 구현
  - 하단/상단 내비게이션 골격(홈·알림함·정산 이력·마이페이지)
  - 모임 상세 내부 탭 네비게이션 골격(일정정보·회차·가입승인관리·공지·정산)
  - 알림 배지 슬롯 등 인터랙션 없는 레이아웃 자리 확보
  - See: `app/(main)/layout.tsx`(상단 헤더+하단 고정 내비, 기존 AuthButton/ThemeSwitcher 재사용), `app/(main)/groups/[groupId]/layout.tsx`(일정정보/가입승인관리/공지 탭). shadcn Tabs 대신 서버 컴포넌트 우선 원칙에 따라 Link 기반 탭으로 구현.

- **Task 003: TypeScript 타입 및 인터페이스 정의** - ✅ 완료
  - 관련 기능: F001~F014 (전체 데이터 계약)
  - PRD 11개 엔티티 기반 도메인 타입 정의: `profiles`, `groups`, `invite_links`, `group_members`, `events`, `event_participants`, `announcements`, `announcement_reads`, `settlements`, `settlement_shares`, `notifications` (정산 엔티티 타입은 정의하되, 실제 API 연동은 Phase 3에서 보류 — [Phase 5: 정산 기능 구현](#phase-5-정산-기능-구현-보류) 참고)
  - 열거형/유니온 타입 정의: 모임 유형(`study`/`golf`/`social`), 가입 상태(`requested`/`approved`/`rejected`), 권한(`owner`/`member`), RSVP(`attending`/`not_attending`), 출석(`attended`/`no_show`), 정산 분담 상태(`requested`/`paid_reported`/`confirmed`), 알림 유형(`join_approved`/`announcement`/`settlement_request`)
  - Server Action 입력/응답 타입 및 폼 Zod 스키마 인터페이스 골격 정의 (`lib/types/`, `lib/schemas/`)
  - 이 타입은 DB 스키마 없이도 PRD 기반으로 먼저 정의한다. Phase 3에서 실제 마이그레이션 후 생성되는 `lib/supabase/database.types.ts`와 정합성을 맞추는 작업(Task 008)에서 최종 조정한다.
  - See: `lib/types/enums.ts`(7종 열거형), `lib/types/domain.ts`(11개 엔티티), `lib/schemas/{group,event,announcement}-schema.ts`(Zod 스키마+`z.infer` 타입). `react-hook-form`/`zod`/`@hookform/resolvers` 설치, shadcn `tabs`/`dialog`/`form`/`select`/`avatar`/`tooltip`/`textarea` 컴포넌트 설치 포함.
  - **추가 반영(권한 매트릭스/F015/F016)**: `Profile.is_admin`(전역 관리자 플래그), `NotificationType`에 `owner_delegated` 추가. 관련 PRD 갱신은 `docs/PRD_events.md`의 "권한 매트릭스"·"모임 위임 정책(F015)" 섹션 참고.

---

### Phase 2: UI/UX 완성 (더미 데이터 활용) - ✅ 완료

Phase 1에서 만든 빈 페이지들을 더미 데이터로 완전히 채워 전체 사용자 플로우를 시각적으로 완성한다. 이 Phase에서는 실제 API 연동이나 데이터베이스 없이 하드코딩된 목업 데이터만 사용한다. 화면을 먼저 완성해 보완할 부분을 확인하고, 여기서 드러난 요구사항을 Phase 3의 DB 스키마 확정(Task 008)에 반영한다.

- **Task 004: 공통 컴포넌트 라이브러리 및 디자인 시스템 구축** - ✅ 완료
  - 관련 기능: F001~F014 (공통 UI 기반)
  - shadcn/ui 기반 공통 컴포넌트 도입(Button/Card/Dialog/Form/Input/Select/Badge/Tabs/Avatar/Toast 등)
  - 모임 유형별 컬러/아이콘 등 디자인 토큰 및 스타일 가이드 확립
  - 반응형 기준(모바일 우선 360~430px) 및 접근성 기준(WCAG AA 명도, 폼 라벨, 터치 타겟 44px+) 적용 규칙 정의
  - 더미 데이터 생성 유틸리티 작성 (`lib/mock/` — 모임/회차/멤버/공지/정산/알림 목업)
  - See: `tasks/004-common-components-design-system.md`. shadcn `skeleton`/`separator`/`progress`/`sonner` 설치, `lib/mock/design-tokens.ts`(모임 유형별 컬러·아이콘, 정산/알림 유형 토큰) 및 7개 엔티티 더미 데이터 파일 작성.

- **Task 005: 인증·홈·모임 관리 페이지 UI 완성 (더미)** - ✅ 완료
  - 관련 기능: F011/F002/F001/F003
  - 로그인 페이지 UI(이메일 폼·Google 버튼·닉네임 설정) — F011
  - 홈/내 모임 목록 UI(다가오는 일정순 카드·유형 필터·모임 만들기 버튼·알림 배지) — F002
  - 모임 생성/수정 폼 UI(제목/유형/장소/정원/설명/반복 규칙·초대 코드 표시 영역) — F001
  - 모임 상세 UI(기본정보 요약·예정 회차 목록·멤버 미리보기·탭·가입 신청 버튼) — F001/F003
  - 모든 데이터는 하드코딩 더미로 표시
  - See: `tasks/005-auth-home-group-ui.md`. `login-form-kr.tsx`, `home-group-list.tsx`, `group-form.tsx`, `group-create-flow.tsx`, `group-edit-form.tsx`, `join-request-button.tsx` 구현.

- **Task 006: 회차·가입승인·공지 페이지 UI 완성 (더미)** - ✅ 완료
  - 관련 기능: F004/F005/F006/F007/F013/F014/F015
  - 가입 승인 관리 UI(신청자 목록·승인/거절 버튼·확정 멤버 명단/연락처·강퇴 버튼·방장 위임 버튼) — F004/F013/F014/F015
  - 회차 상세/출석 관리 UI(회차 일시·장소·참석 의사표시 버튼·참석 인원 목록·출석 체크 토글·노쇼 이력) — F005
  - 공지 작성/목록 UI(작성 폼·작성일순 목록·읽음 인원 표시·상세 뷰) — F006/F007
  - 모든 데이터는 하드코딩 더미로 표시
  - See: `tasks/006-events-membership-announcements-ui.md`. shadcn `alert-dialog` 신규 설치, `members-manager.tsx`(승인/거절/강퇴/위임), `event-attendance-manager.tsx`(RSVP/출석체크), `announcement-form.tsx`+`announcements-list.tsx`(작성/읽음추적) 구현. F015(방장 위임)를 이 Task에서 함께 반영.

- **Task 007: 정산·알림·마이페이지 UI 완성 (더미)** - ✅ 완료
  - 관련 기능: F008/F009/F010/F012/F005/F013/F015
  - 정산 등록 UI(`groups/[groupId]/events/[eventId]/settlements/new` — 회차 상세에서 진입, 비용 항목 다중 입력·균등 분담 미리보기·계좌정보·요청 발송 버튼) — F008
  - 정산 현황 UI(`groups/[groupId]/events/[eventId]/settlements/[settlementId]` — 회차별 정산 상세, 내 분담액·계좌정보·입금 완료 버튼·입금 확인·상태 배지) — F009
  - 정산 이력 목록 UI(`settlements/history` — 모임별 과거 정산 목록·총액/인당/완료율)와 정산 이력 상세 UI(`settlements/history/[settlementId]` — 목록에서 항목 클릭 시 이동) — F012
  - 알림함 UI(최신순 목록·유형별 아이콘·읽음/안읽음) — F010
  - 마이페이지 UI(프로필 수정·노쇼 이력·모임 탈퇴 버튼, 방장 탈퇴 시 F015 자동 위임 대상 안내) — F005/F013/F015
  - 전체 페이지 반응형/모바일 최적화 검증 및 사용자 플로우 네비게이션 완성
  - See: `tasks/007-settlement-notification-profile-ui.md`. `settlement-new-form.tsx`, `settlement-status-view.tsx`, 정산 이력 목록/상세, `notifications-list.tsx`, `profile-editor.tsx`+`group-leave-button.tsx`(F015 다음 방장 후보 계산 포함) 구현. Chrome 브라우저 자동화로 400px 뷰포트 전체 플로우 검증 완료.

---

### Phase 3: 핵심 기능 구현

이 Phase에서 비로소 Supabase 데이터베이스 마이그레이션·RLS를 실제 적용한다(Task 008). Phase 2에서 더미 데이터로 UI를 완성하며 확정한 데이터 모델을 스키마에 반영한 뒤, 더미 데이터를 실제 API(Server Action/Supabase 쿼리)로 교체한다. 정산(F008/F009/F012)을 제외한 핵심 기능을 도메인별 Task로 세분화해 구현하며, 각 API/비즈니스 로직 Task에는 Playwright MCP E2E 테스트 시나리오를 포함한다. 정산 실제 구현은 Phase 4 이후 [Phase 5: 정산 기능 구현](#phase-5-정산-기능-구현-보류)에서 별도로 진행한다.

- **Task 008: Supabase 데이터베이스 마이그레이션 및 RLS 적용** - ✅ 완료
  - 관련 기능: F001~F007, F010, F011, F013, F014, F015, F016 (정산 제외 데이터 모델)
  - Phase 2에서 더미 데이터로 UI를 완성하며 확정·보완한 데이터 모델을 최종 스키마에 반영
  - PRD 엔티티(`profiles`, `groups`, `invite_links`, `group_members`, `events`, `event_participants`, `announcements`, `announcement_reads`, `notifications`)의 테이블·컬럼·외래키 관계를 Supabase MCP `apply_migration`으로 실제 생성 (정산 엔티티 `settlements`/`settlement_shares`는 이번 마이그레이션에서 제외, [Phase 5: 정산 기능 구현](#phase-5-정산-기능-구현-보류)에서 별도 적용)
  - `profiles.is_admin`(전역 관리자 플래그, 기본 false) 컬럼 반영 — F016
  - 열거형/유니온 상태값(모임 유형, 가입 상태, RSVP, 출석, 알림 유형에 `owner_delegated` 추가) 제약조건 반영
  - RLS 정책 적용(모임 단위 데이터 격리, 연락처는 승인된 `group_members`에게만 노출, 관리자 콘솔은 `profiles.is_admin=true`에 한해 전체 테이블 조회/갱신 허용하는 정책 추가)
  - `generate_typescript_types`로 `lib/supabase/database.types.ts` 생성 후, Phase 1(Task 003)에서 PRD 기반으로 먼저 정의한 도메인 타입·Zod 스키마와 정합성을 대조·조정
  - `list_tables`/`get_advisors`로 스키마·보안 정책 검증
  - See: 원격 프로젝트에 남아있던 스타터킷 기본 산출물(`profiles`의 email/username/full_name/bio/website 컬럼, `instruments` 데모 테이블)을 DROP 후 domain.ts 기준으로 재생성. `is_group_member`/`is_group_owner`/`is_admin` SECURITY DEFINER 헬퍼 함수로 RLS 정책 구성, `auth_rls_initplan`(41건)·`multiple_permissive_policies`(155건)·`unindexed_foreign_keys`(11건) 성능 이슈를 정책 재작성과 인덱스 추가로 모두 해소. `app/instruments/page.tsx`(삭제된 테이블 참조 죽은 코드) 삭제.
  - **알려진 이슈**: `/admin` 경로가 `proxy.ts` 인증 체크에서 제외되어 있고 관리자 페이지 어디에도 `role`/`is_admin` 검증이 없어, 비인증/일반 사용자도 `/admin/dashboard`에 직접 접근 가능한 상태다. Task 016-1에서 반드시 해소해야 하며, Task 017(배포) 착수 전 필수 게이트로 삼는다(자세한 내용은 Task 016-1 항목 참고).
  - **발견 및 수정된 회귀 버그(Task 009 검증 중 확인)**: `is_group_member`/`is_group_owner`/`is_admin` 헬퍼 함수의 `anon`/`authenticated`/`PUBLIC` EXECUTE 권한을 모두 회수했는데, 이 때문에 RLS 정책이 내부적으로 이 함수들을 호출하는 것까지 함께 막혀 로그인한 사용자가 자기 자신의 `profiles`조차 조회하지 못하는(403) 상태였다. `grant execute ... to authenticated`로 3개 함수 모두 재부여해 해결(`anon`에는 부여하지 않음). 이로 인해 `get_advisors(security)`에 "authenticated 역할이 RPC로 직접 호출 가능" WARN이 다시 나타나지만, boolean 단일 값만 반환하는 함수라 실질 위험은 낮다고 판단해 그대로 두기로 확정(사용자 확인 완료).

- **Task 009: 인증 시스템 구현** - ✅ 완료
  - 관련 기능: F011
  - Task 008에서 적용한 마이그레이션·RLS·3종 Supabase 클라이언트(`client.ts`/`server.ts`/`proxy.ts`) 연동 확인
  - 이메일 회원가입/로그인·Google OAuth·로그아웃 구현, 최초 로그인 시 닉네임 설정 및 `profiles` 생성
  - `proxy.ts`(`updateSession`)에 인증 가드 반영: `(main)` 경로 보호, 미인증 시 `/auth/login` 리다이렉트, 초대 링크(`/invite/[code]`) 예외 허용
  - **Playwright E2E 테스트**: 이메일 가입→로그인→닉네임 설정→홈 진입, Google OAuth 로그인, 로그아웃 후 보호 경로 접근 시 리다이렉트, 미인증 초대 링크 접근 허용
  - See: shrimp-task-manager에 7개 서브태스크로 등록해 순서대로 완료. (1) `handle_new_user` 트리거 수정 — 닉네임 자동 채움(이메일 앞부분) 제거, `profiles.name=''`을 "닉네임 미설정" 판별 기준으로 확정. (2) `login-form-kr.tsx` 실연동 — `signInWithPassword` + Google OAuth(`components/login-form.tsx` 원본 패턴 재사용) + 로그인 성공 후 `profiles.is_admin` 조회로 `/admin/dashboard` vs `/` 분기. (3) `sign-up-form-kr.tsx` 실연동 — `signUp` + `emailRedirectTo`를 `/auth/confirm`으로 설정(기존 완성된 `verifyOtp` 라우트 재사용). (4) `/auth/setup-profile` 전용 페이지 신설 — `profile-editor.tsx` 패턴 재사용, 미인증/이미 설정된 사용자 리다이렉트 가드 포함(`cacheComponents` 환경 대응으로 Suspense 경계 적용). (5) `proxy.ts`의 mockSession 조건과 도달 불가능한 `/login` 죽은 코드 제거, `/invite` 예외 명시, 로그아웃 버튼들을 `signOut()` 단독으로 정리. (6) `lib/mock-auth/` 디렉토리 전체 삭제, `app/(main)/layout.tsx`·`page.tsx`의 `isAuthenticated`를 실제 `getClaims()`/`getUser()` 기반으로 통합. (7) Playwright E2E로 미인증 초대링크 허용, 미인증 보호경로 리다이렉트, 실제 이메일 가입 성공, 미인증 계정 로그인 시 실제 Supabase 에러 표시 4가지 검증.
  - **개발 환경 임시 설정**: Supabase 기본 메일 서비스(`mail.app.supabase.io`)의 발송 제한/스팸 처리로 회원가입 확인 메일이 실제로 수신되지 않는 문제가 발견되어, Supabase 대시보드(Authentication > Providers > Email)에서 "Confirm email"을 일시 비활성화했다. 이후 실제 계정(`confirm-test-*@gmail.com`)으로 회원가입→즉시 로그인→닉네임 설정 강제 리다이렉트→닉네임 저장→홈 진입→로그아웃까지 전체 플로우를 Playwright로 완주 검증했다. **이 설정은 코드 변경이 아니라 Supabase 대시보드 토글이므로 언제든 되돌릴 수 있고, 기존 가입 계정에는 영향이 없다 — 다시 켜면 그 시점 이후 신규 가입자부터 이메일 인증이 재적용된다.** `emailRedirectTo`/`/auth/confirm` 라우트 등 코드는 그대로 두었으므로 다시 켜도 정상 동작한다. **Task 017(배포) 착수 전 반드시 다시 활성화하거나 실제 SMTP(Resend/SendGrid 등) 연동으로 교체해야 한다** — Task 016-1과 함께 배포 전 체크리스트에 추가.
  - **범위 제외 확인**: 프로필 아바타 이미지 업로드(Supabase Storage 버킷 생성 포함)는 이 Task가 아니라 Task 016에서 다룬다. `avatar_url` 컬럼은 Task 008에서 이미 준비되어 있어 Task 016에서 값만 채우면 된다.

- **Task 010: 모임 CRUD 및 초대·가입 신청 구현**
  - 관련 기능: F001/F002/F003
  - 모임 생성/수정/취소 Server Action + Supabase 쿼리, 저장 시 `invite_links` 초대 코드 자동 생성 — F001
  - 홈 내 모임 목록 실데이터 조회(다가오는 일정순·유형 필터, RLS로 가입 모임만 노출) — F002
  - 초대 링크 진입 시 미가입자 `group_members`에 `status=requested` 생성(모임당 최초 1회), 정원 도달 시 신청 비활성화 — F003
  - **Playwright E2E 테스트**: 모임 생성→초대 코드 생성 확인, 홈 목록/필터 반영, 초대 링크로 가입 신청→중복 신청 차단, 정원 초과 시 비활성화

- **Task 011: 가입 승인·멤버 관리 및 참여자 명단 구현**
  - 관련 기능: F004/F013/F014/F015
  - 방장 가입 신청 승인/거절 Server Action(`status` 전환), 처리 결과 `notifications` 생성 — F004
  - 확정 멤버 명단·연락처 조회(RLS: 승인된 `group_members`에게만 연락처 노출) — F014
  - 멤버 강퇴 및 멤버 자발적 탈퇴 처리(`group_members` 삭제/상태 전환) — F013
  - 방장 권한 위임 구현(F015): 방장의 수동 위임(대상 멤버 지정 → `groups.owner_id` 갱신 + 양측 `group_members.role` 상호 전환) 및 방장 탈퇴 시 자동 승계(`event_participants.rsvp=attending`이고 `event_datetime`이 가장 이른 예정 회차 참석자에게 자동 위임), 위임 완료 시 `owner_delegated` 알림 생성
  - **Playwright E2E 테스트**: 방장 승인/거절→신청자 알림 확인, 비방장 접근 차단(RLS/권한), 강퇴 후 목록 반영, 탈퇴 후 홈에서 모임 제거, 미승인자 연락처 비노출, 수동 위임 후 권한 전환 확인, 방장 탈퇴 시 다음 참석 예정자 자동 승계 및 알림 발송 확인, 참석 예정자가 없는 상태에서 방장 탈퇴 시 처리 확인

- **Task 012: 회차 참석 의사표시·출석 체크(노쇼) 구현**
  - 관련 기능: F005
  - 회차(`events`) 조회 및 멤버 참석 의사표시(`event_participants.rsvp`) — 가입 멤버는 재신청 없이 모든 회차 참여 가능
  - 방장 당일 출석/노쇼 체크(`attendance`) 및 참여자별 노쇼 이력 누적(마이페이지 연동)
  - 출석 체크 완료 상태 필드는 이후 정산 대상 회차 판별에 재사용될 수 있도록 유지(정산 자체는 이번 범위 제외)
  - **Playwright E2E 테스트**: 멤버 참석/불참 토글, 방장 출석/노쇼 체크→노쇼 이력 마이페이지 반영, 미가입자 참석 표시 차단

- **Task 013: 공지 작성·조회 및 읽음 추적 구현**
  - 관련 기능: F006/F007/F010
  - 방장 공지 작성(모임/특정 회차 대상) Server Action, 작성일순 목록 조회 — F006
  - 공지 등록 시 대상 멤버 `notifications` 생성 — F010
  - 열람 시 자동 읽음 처리(`announcement_reads`), 방장 읽음/미확인 인원 수 표시 — F007
  - **Playwright E2E 테스트**: 방장 공지 작성→멤버 알림 생성, 멤버 열람 시 읽음 자동 기록, 방장 읽음 카운트 증가, 비방장 작성 폼 접근 차단

- **Task 014: 알림함 통합 및 읽음 처리 구현**
  - 관련 기능: F010
  - 알림함 최신순 목록 실데이터 조회, 유형별(가입승인/공지) 아이콘 및 읽음/안읽음 표시(정산 요청 알림 유형은 [Phase 5: 정산 기능 구현](#phase-5-정산-기능-구현-보류)에서 추가)
  - 알림 클릭 시 관련 리소스(모임 상세/공지)로 이동 및 `is_read` 처리
  - 홈 알림 배지 미확인 카운트 실연동
  - **Playwright E2E 테스트**: F004/F006에서 생성된 알림이 알림함에 집계, 클릭 시 이동+읽음 처리, 미확인 배지 카운트 정확성

- **Task 014-1: 핵심 기능 통합 테스트**
  - 관련 기능: F001~F007, F010, F011, F013, F014 전체 플로우 (정산 제외)
  - Playwright MCP로 전체 사용자 여정 E2E 테스트: 로그인→모임 생성→초대→가입 신청→승인→회차 참석/출석→공지/읽음→알림 확인
  - RLS 기반 모임 단위 데이터 격리 및 권한(방장/멤버) 경계 검증
  - 에러 핸들링·엣지 케이스 테스트(정원 초과, 중복 가입, 미인증 접근)

---

### Phase 4: 고급 기능 및 최적화

우선순위가 낮은 부가 기능과 성능 최적화, 배포를 진행한다.

- **Task 016: 부가 기능 및 사용자 경험 향상**
  - 관련 기능: F013(강퇴/탈퇴 예외 흐름 보강), F005(노쇼 이력 통계 뷰)
  - 프로필 아바타 업로드(Supabase Storage) 등 마이페이지 부가 기능
  - 반복 일정(`recurrence_rule`/`recurrence_end_date`) 기반 회차 자동 생성 로직(개별 회차 예외는 MVP 제외)
  - 빈 상태(empty state)·로딩 스켈레톤·에러 바운더리 등 UX 디테일 보강

- **Task 016-1: 관리자 콘솔 구현**
  - 관련 기능: F016
  - `profiles.is_admin=true` 사용자만 접근 가능한 관리자 콘솔 라우트·가드 구현(비관리자 접근 시 차단)
  - 전체 모임/유저 목록 조회, 모임/유저 정지 처리, 신고 처리, 강제 삭제 Server Action 구현
  - **Playwright E2E 테스트**: 비관리자 접근 차단, 관리자 모임/유저 정지·강제 삭제 동작 확인, 신고 처리 플로우
  - **알려진 취약점(Task 008 시점에 확인, 이 Task에서 해소 필수)**: 현재 `lib/supabase/proxy.ts`의 `updateSession`은 `/admin`으로 시작하는 경로를 인증 체크 대상에서 제외하고 있고(`!request.nextUrl.pathname.startsWith("/admin")`), `app/admin/layout.tsx`를 포함한 어떤 관리자 페이지에도 `role`/`is_admin` 검증 코드가 없다. 즉 로그인하지 않은 사용자나 일반 사용자도 주소창에 `/admin/dashboard`를 직접 입력하면 그대로 접근할 수 있는 상태다. 로그인 폼(`login-form-kr.tsx`)이 로그인 성공 후 `profiles.is_admin` 조회 결과로 `/admin/dashboard` vs `/`로 이동시키는 것(Task 009에서 구현)은 UX 분기일 뿐, 서버 측 접근 제어가 아니다. 이 Task에서 반드시 실제 가드(`profiles.is_admin` 기준, RLS `is_admin()` 헬퍼 함수 재사용)를 구현해야 한다.

- **🚧 배포 전 필수 게이트**: Task 017(Vercel 배포) 착수 전 다음 두 가지를 반드시 재확인한다. (1) Task 016-1의 관리자 가드 구현 여부 — 없이 배포하면 관리자 콘솔이 비인증/일반 사용자에게 그대로 노출된다. (2) Task 009에서 개발 편의를 위해 Supabase 대시보드에서 비활성화한 "Confirm email"(이메일 인증) 설정을 다시 활성화하거나 실제 SMTP 연동으로 교체 — 그대로 두면 이메일 인증 없이 누구나 임의 이메일로 즉시 가입·로그인 가능한 상태로 서비스가 열린다. 어떤 사정으로 Task 순서가 바뀌거나 017을 먼저 처리하게 되더라도 이 두 게이트는 생략하지 않는다.

- **Task 017: 성능 최적화 및 Vercel 배포**
  - 관련 기능: 비기능 요구사항(성능/보안/접근성)
  - Server Component 데이터 페칭 최적화, 캐싱 전략(`cacheComponents`) 점검, 이미지/번들 최적화
  - Supabase `get_advisors`로 RLS·보안 어드바이저 점검 및 접근성(WCAG AA) 최종 검수
  - Vercel 환경 변수(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) 설정 및 배포
  - 모니터링·로깅 구성 및 출시 전 QA

---

### Phase 5: 정산 기능 구현 (보류)

정산(비용 등록·자동 균등 분담·입금 트래킹·정산 이력)은 라우트·타입·UI 등 구조와 디자인까지는 Phase 1~2에 포함되어 있다(Task 001의 정산 라우트, Task 003의 `settlements`/`settlement_shares` 타입, Task 004의 정산 더미 유틸, Task 007의 정산 UI). 다만 **실제 데이터베이스 적용과 API 연동·비즈니스 로직 구현은 이번 로드맵 범위에서 제외**하고 이 Phase에서 별도 진행한다.

**시작 조건**: Phase 4(Task 017, Vercel 배포)까지 완료되어 정산을 제외한 MVP가 정상 운영 중일 때 착수한다. 즉 이 Phase는 "마지막으로 완료된 작업"이 Task 017인 상태에서 개발 워크플로우 1번(우선순위 작업은 마지막 완료 작업 다음에 삽입) 규칙에 따라 Task 018부터 이어서 진행한다. Phase 1~4 도중에는 착수하지 않는다.

- **Task 018: Supabase 정산 테이블 마이그레이션 및 RLS 적용** - 우선순위
  - 관련 기능: F008/F009/F012
  - `settlements`, `settlement_shares` 테이블·외래키·정산 분담 상태(`requested`/`paid_reported`/`confirmed`) 제약조건을 Supabase MCP `apply_migration`으로 생성 (Task 008에서 제외했던 부분)
  - 정산 관련 RLS 정책 적용, `generate_typescript_types`로 타입 갱신

- **Task 019: 정산 등록·자동 균등 분담 및 입금 트래킹 구현**
  - 관련 기능: F008/F009/F012/F010
  - `groups/[groupId]/events/[eventId]/settlements/new`에서 해당 회차 대상 정산 등록(`settlements.event_id`로 회차 종속, 비용 다중 항목·계좌정보), **출석 확정 인원 기준 균등 분담 자동 계산**(`settlement_shares` 생성) — F008
  - 정산 요청 시 대상자 `notifications` 생성(`settlement_request` 알림 유형 추가, Task 014 알림함과 연동) — F010
  - `groups/[groupId]/events/[eventId]/settlements/[settlementId]`에서 참여자 입금 완료 자기 신고(`status=paid_reported`)→방장 입금 확인(`status=confirmed`), 상태 배지 — F009
  - `settlements/history`에서 모임별 완료 정산 목록 조회, 항목 클릭 시 `settlements/history/[settlementId]`로 이동해 총액·인당·완료율 상세 조회 — F012
  - **Playwright E2E 테스트**: 미출석 회차 정산 등록 차단, 균등 분담 금액 정확성 검증(총액/인원=인당, 나머지 처리), 입금 완료→방장 확인→상태 전환, 전원 확인 시 이력 목록 반영 및 상세 페이지 조회, 정산 요청 알림 생성, 동일 모임 내 서로 다른 회차의 정산이 각각 독립적으로 조회됨을 검증

- **Task 019-1: 정산 포함 전체 통합 재테스트**
  - 관련 기능: F001~F014 전체 플로우 (정산 포함 최초 통합 검증)
  - Playwright MCP로 Task 014-1 시나리오에 정산 단계를 더한 전체 사용자 여정 E2E 테스트: 로그인→모임 생성→초대→가입 신청→승인→회차 참석/출석→공지/읽음→**정산 등록→입금 완료→방장 확인→정산 이력**→알림 확인
  - 정산 요청 알림(`settlement_request`)이 Task 014 알림함(가입승인/공지 알림)과 충돌 없이 함께 집계·표시되는지 검증
  - 정산 RLS 정책이 Phase 3에서 적용한 기존 RLS 정책(모임 단위 데이터 격리, 연락처 노출 제한)과 상충하지 않는지 검증
  - 회귀 테스트: Task 014-1에서 통과했던 정산 제외 플로우가 정산 기능 추가 후에도 동일하게 동작하는지 재확인

---

## 진행 상태 범례

- **✅ - 완료**: 완료된 작업 (완료 시 `See: /tasks/XXX-xxx.md` 참조 추가)
- **- 우선순위**: 즉시 시작해야 할 작업
- **상태 없음**: 대기 중인 작업
