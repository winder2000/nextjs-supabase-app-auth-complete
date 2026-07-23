# Task 004: 공통 컴포넌트 라이브러리 및 디자인 시스템 구축

## 개요

Phase 2(UI/UX 완성) 전체(Task 005~007)의 선행 기반 작업이다. 이 Task는 화면을 직접 완성하지 않고, 이후 Task들이 공통으로 사용할 **UI 프리미티브**, **디자인 토큰**, **더미 데이터 유틸리티**를 준비한다.

- 관련 기능 ID: F001~F014 (전체 페이지가 사용하는 공통 UI 기반)
- 관련 문서: `docs/PRD_events.md`, `docs/ROADMAP_event.md` (Phase 2)
- 실제 Supabase 연동은 다루지 않는다. 이 Task의 산출물은 모두 정적 상수/더미 배열이다.

## 고수준 명세

1. **shadcn/ui 추가 프리미티브 설치**
   - 기존 설치분: avatar, badge, button, card, checkbox, dialog, dropdown-menu, form, input, label, select, tabs, textarea, tooltip
   - 신규 설치: `skeleton`(로딩), `separator`(구분선), `progress`(정산 완료율 등 진행률 표시), `sonner`(Toast, 제출 시뮬레이션 피드백)
   - `sonner`의 `Toaster`를 루트 레이아웃(`app/layout.tsx`)에 마운트해 이후 Task에서 바로 `toast()` 호출만으로 사용 가능하게 구성

2. **디자인 토큰 (`lib/mock/design-tokens.ts`)**
   - 모임 유형(`GroupType`: `study`/`golf`/`social`)별 한글 라벨, lucide-react 아이콘, 컬러 클래스(배지/아이콘 배경·텍스트/강조 버튼)를 정의
   - 정산 분담 상태(`SettlementShareStatus`)별 배지 색상, 알림 유형(`NotificationType`)별 한글 라벨 정의
   - 모든 컬러 조합은 WCAG AA 명도 대비(4.5:1 이상)를 만족하는 shade(700 텍스트 / 100 배경, 다크모드는 200 텍스트 / 950 배경)로 구성
   - 반응형/접근성 공통 상수(모바일 컨테이너 클래스, 터치 타겟 최소 높이) 포함

3. **더미 데이터 유틸리티 (`lib/mock/` 디렉토리 신설)**
   - `lib/types/domain.ts`의 11개 엔티티 인터페이스를 그대로 사용하는 하드코딩 배열을 엔티티별 파일로 분리
   - 각 파일은 배열 export와 함께 `groupId`/`eventId` 등으로 필터링하는 조회 헬퍼 함수를 함께 export
   - Phase 3에서 Supabase 쿼리로 1:1 치환될 것을 전제로, 헬퍼 함수의 반환 타입은 실제 쿼리 결과 배열과 동일한 형태(엔티티 인터페이스 배열)로 유지
   - 엔티티 간 참조(FK에 해당하는 필드)가 서로 실존하는 ID를 가리키도록 구성해 참조 무결성을 보장

## 관련 파일

| 파일                          | 상태            | 설명                                      |
| ----------------------------- | --------------- | ----------------------------------------- |
| `components/ui/skeleton.tsx`  | CREATE (shadcn) | 로딩 스켈레톤                             |
| `components/ui/separator.tsx` | CREATE (shadcn) | 구분선                                    |
| `components/ui/progress.tsx`  | CREATE (shadcn) | 진행률 바                                 |
| `components/ui/sonner.tsx`    | CREATE (shadcn) | Toast 알림                                |
| `app/layout.tsx`              | MODIFY          | `Toaster` 마운트                          |
| `lib/mock/design-tokens.ts`   | CREATE          | 모임 유형/정산 상태/알림 유형 디자인 토큰 |
| `lib/mock/profiles.ts`        | CREATE          | 사용자 프로필 더미 데이터                 |
| `lib/mock/groups.ts`          | CREATE          | 모임·초대 링크 더미 데이터                |
| `lib/mock/members.ts`         | CREATE          | 모임 가입/멤버십 더미 데이터              |
| `lib/mock/events.ts`          | CREATE          | 회차·참석/출석 더미 데이터                |
| `lib/mock/announcements.ts`   | CREATE          | 공지·읽음 더미 데이터                     |
| `lib/mock/settlements.ts`     | CREATE          | 정산·분담 더미 데이터                     |
| `lib/mock/notifications.ts`   | CREATE          | 인앱 알림 더미 데이터                     |
| `lib/types/domain.ts`         | REFERENCE       | 11개 엔티티 인터페이스                    |
| `lib/types/enums.ts`          | REFERENCE       | 7종 열거형                                |

## 더미 데이터 참조 관계

```
profiles (8명, profile-01 ~ profile-08, profile-01 = 현재 로그인 사용자)
  └─ groups (4개, group-01 ~ group-04) — owner_id → profiles
       ├─ invite_links (모임당 1개) — group_id → groups
       ├─ group_members (14건) — group_id → groups, profile_id → profiles
       ├─ events (6개, event-01 ~ event-06) — group_id → groups
       │    └─ event_participants (11건) — event_id → events, profile_id → profiles
       ├─ announcements (4개) — group_id → groups, event_id → events(nullable), created_by → profiles
       │    └─ announcement_reads (5건) — announcement_id → announcements, profile_id → profiles
       └─ settlements (2개, completed 상태 event에만 연결) — event_id → events
            └─ settlement_shares (6건) — settlement_id → settlements, profile_id → profiles
notifications (5건) — recipient_id → profiles, related_id → group/announcement/settlement id
```

## 수락 기준

- [x] `npx shadcn@latest add`로 설치한 `skeleton`/`separator`/`progress`/`sonner`가 `components/ui/`에 정상 추가된다.
- [x] `Toaster`가 루트 레이아웃에 마운트되어 이후 Task에서 별도 설정 없이 `toast()`를 호출할 수 있다.
- [x] `lib/mock/design-tokens.ts`가 `GroupType` 3종에 대한 라벨·아이콘·색상 클래스를 export하며, 배경/텍스트 조합이 WCAG AA 명도 대비를 만족한다.
- [x] `lib/mock/` 각 파일이 `lib/types/domain.ts`의 인터페이스를 만족하는 더미 배열과 조회 헬퍼 함수를 named export하며, 다른 파일에서 `@/lib/mock/*` 형태로 import 가능하다.
- [x] 엔티티 간 참조 필드(FK)가 모두 실존하는 ID를 가리켜 참조 무결성이 깨지지 않는다.
- [x] 각 mock 파일이 300줄 이하를 유지한다.
- [x] `npm run lint`, `npm run build`가 모두 통과한다.

## 구현 단계

1. `tasks/` 디렉토리 신설 및 본 문서 작성
2. 기존 `components/ui/` 목록과 Task 005~007에서 필요할 프리미티브를 비교해 부족분(`skeleton`/`separator`/`progress`/`sonner`) 설치
3. `sonner`의 `Toaster`를 `app/layout.tsx`에 마운트
4. `lib/mock/design-tokens.ts` 작성 — 모임 유형/정산 상태/알림 유형 디자인 토큰, 반응형·접근성 공통 상수
5. `lib/mock/profiles.ts` 작성 — 다른 모든 엔티티가 참조하는 기준 프로필 8건
6. `lib/mock/groups.ts` 작성 — 모임 4건, 초대 링크 4건
7. `lib/mock/members.ts` 작성 — 모임 가입/멤버십 14건(승인/대기/거절 상태 포함)
8. `lib/mock/events.ts` 작성 — 회차 6건, 참석/출석 11건
9. `lib/mock/announcements.ts` 작성 — 공지 4건, 읽음 기록 5건
10. `lib/mock/settlements.ts` 작성 — 정산 2건, 분담 6건(진행 중/완료 케이스 포함)
11. `lib/mock/notifications.ts` 작성 — 알림 5건
12. 전체 mock 파일 간 참조 ID 교차 검증(grep 대사)
13. `npm run lint` → `npm run build` 순으로 검증

## 참고

- Playwright MCP 테스트 체크리스트는 이 Task에서는 포함하지 않는다. 이 Task는 API/비즈니스 로직이 아닌 단순 UI 골격·정적 더미 데이터 준비 작업이기 때문이다(로드맵 개발 워크플로우 3항 예외 조건).
- `docs/ROADMAP_event.md`의 Task 004 완료 표시는 이 문서 작성자가 아닌 사용자 검토 후 별도로 처리한다.
