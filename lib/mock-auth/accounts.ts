/**
 * ⚠️ TEMPORARY MOCK AUTH (Phase 2 전용)
 *
 * Supabase 실제 인증 연동(Phase 3 Task 009~010) 시 이 디렉토리(lib/mock-auth/) 전체와
 * 이 모듈을 import하는 각 파일의 "MOCK AUTH" 표시 블록을 통째로 삭제하면 된다.
 *
 * 테스트 단계에서 이메일/비밀번호 형식 검증 없이 로그인을 확인할 수 있도록
 * 고정된 더미 계정 목록만 제공한다. 실제 회원가입은 아무 값이나 성공 처리되며
 * 계정을 저장하지 않는다.
 */

export interface MockAccount {
  email: string;
  password: string;
  role: "admin" | "user";
}

export const MOCK_ACCOUNTS: MockAccount[] = [
  { email: "admin@example.com", password: "admin1234", role: "admin" },
  { email: "aaa@aaa.com", password: "aaa", role: "user" },
  { email: "bbb@bbb.com", password: "bbb", role: "user" },
];

export function findMockAccount(
  email: string,
  password: string
): MockAccount | undefined {
  return MOCK_ACCOUNTS.find(
    (account) => account.email === email && account.password === password
  );
}
