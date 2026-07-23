/**
 * ⚠️ TEMPORARY MOCK AUTH (Phase 2 전용)
 *
 * Supabase 실제 인증 연동 시 이 파일과 이 함수를 사용하는 곳의 import를
 * "실제 Supabase getClaims() 결과만으로 판단"하는 코드로 되돌리면 된다.
 *
 * 서버 컴포넌트(홈/레이아웃 등)에서 "로그인 여부"를 판단할 때
 * 1) env var가 없으면 항상 로그인된 것으로 간주(기존 프로젝트 정책)
 * 2) 실제 Supabase 세션이 있으면 로그인된 것으로 간주
 * 3) mock_session 쿠키가 있으면(더미 로그인) 로그인된 것으로 간주
 * 세 가지를 모두 확인한다.
 */

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { hasEnvVars } from "@/lib/utils";
import { MOCK_SESSION_COOKIE, parseMockSessionFromCookieValue } from "./server";

export async function isAuthenticated(): Promise<boolean> {
  if (!hasEnvVars) return true;

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (data?.claims !== undefined && data?.claims !== null) return true;

  // ↓↓↓ MOCK AUTH — Supabase 연동 시 이 블록 삭제
  const cookieStore = await cookies();
  const mockSession = parseMockSessionFromCookieValue(
    cookieStore.get(MOCK_SESSION_COOKIE)?.value
  );
  return mockSession !== null;
  // ↑↑↑ MOCK AUTH 끝
}
