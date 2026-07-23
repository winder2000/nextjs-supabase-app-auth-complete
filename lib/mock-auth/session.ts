/**
 * ⚠️ TEMPORARY MOCK AUTH (Phase 2 전용)
 *
 * Supabase 실제 인증 연동 시 이 디렉토리(lib/mock-auth/) 전체를 삭제하면 된다.
 *
 * document.cookie로 브라우저에 더미 세션을 저장/조회한다. HttpOnly가 아니므로
 * 실제 인증 보안 목적이 아닌, Phase 2 UI 흐름 검증 전용이다.
 */

import type { MockAccount } from "./accounts";

export const MOCK_SESSION_COOKIE = "mock_session";

/** 클라이언트 컴포넌트에서 로그인/회원가입 성공 시 호출 */
export function setMockSession(account: Pick<MockAccount, "email" | "role">) {
  const value = encodeURIComponent(JSON.stringify(account));
  // 세션 쿠키(브라우저 종료 시 만료), 전체 경로에 적용
  document.cookie = `${MOCK_SESSION_COOKIE}=${value}; path=/`;
}

/** 클라이언트 컴포넌트에서 로그아웃 시 호출 */
export function clearMockSession() {
  document.cookie = `${MOCK_SESSION_COOKIE}=; path=/; max-age=0`;
}
