import { cookies } from "next/headers";
import Link from "next/link";
import { Button } from "./ui/button";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "./logout-button";
// TODO(MOCK AUTH — Supabase 연동 시 이 import와 아래 mockSession 관련 코드 삭제)
import {
  MOCK_SESSION_COOKIE,
  parseMockSessionFromCookieValue,
} from "@/lib/mock-auth/server";

export async function AuthButton() {
  const supabase = await createClient();

  // You can also use getUser() which will be slower.
  const { data } = await supabase.auth.getClaims();

  const user = data?.claims;

  // ↓↓↓ MOCK AUTH — Supabase 연동 시 이 블록 삭제
  const cookieStore = await cookies();
  const mockSession = parseMockSessionFromCookieValue(
    cookieStore.get(MOCK_SESSION_COOKIE)?.value
  );
  const displayEmail = user?.email ?? mockSession?.email;
  // ↑↑↑ MOCK AUTH 끝

  return displayEmail ? (
    <div className="flex min-w-0 items-center gap-2">
      <span className="min-w-0 truncate">{displayEmail}</span>
      <div className="shrink-0">
        <LogoutButton />
      </div>
    </div>
  ) : (
    <div className="flex gap-2">
      <Button asChild size="sm" variant={"outline"}>
        <Link href="/auth/login">Sign in</Link>
      </Button>
      <Button asChild size="sm" variant={"default"}>
        <Link href="/auth/sign-up">Sign up</Link>
      </Button>
    </div>
  );
}
