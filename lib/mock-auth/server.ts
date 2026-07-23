/**
 * ⚠️ TEMPORARY MOCK AUTH (Phase 2 전용)
 *
 * Supabase 실제 인증 연동 시 이 디렉토리(lib/mock-auth/) 전체를 삭제하면 된다.
 *
 * 서버 컴포넌트/미들웨어에서 mock_session 쿠키를 읽어 더미 로그인 여부를 판별한다.
 */

import { MOCK_SESSION_COOKIE } from "./session";
import type { MockAccount } from "./accounts";

/** 쿠키 원문(name=value 목록)에서 mock_session 값을 파싱 */
export function parseMockSessionFromCookieValue(
  cookieValue: string | undefined
): Pick<MockAccount, "email" | "role"> | null {
  if (!cookieValue) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(cookieValue));
    if (
      parsed &&
      typeof parsed.email === "string" &&
      typeof parsed.role === "string"
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export { MOCK_SESSION_COOKIE };
