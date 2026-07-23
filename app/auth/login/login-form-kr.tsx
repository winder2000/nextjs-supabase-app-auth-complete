"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
// TODO(MOCK AUTH — Supabase 연동 시 이 import와 아래 분기 블록 삭제): lib/mock-auth/ 전체 제거
import { findMockAccount } from "@/lib/mock-auth/accounts";
import { setMockSession } from "@/lib/mock-auth/session";

/**
 * 한글 톤 로그인 폼 (Phase 2 UI 골격 단계)
 * - components/login-form.tsx(스타터킷 산출물)의 레이아웃/에러 표시 패턴만 참고
 * - 실제 Supabase 인증 호출은 하지 않고 클라이언트 상태만 시뮬레이션한다
 * - 실제 로그인 연동은 Phase 3 Task 009~010에서 구현 예정
 */
export function LoginFormKr({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // TODO(Phase 3 Task 009~010): 실제 Supabase signInWithPassword 연동

    // ↓↓↓ MOCK AUTH — Supabase 연동 시 이 블록을 실제 signInWithPassword 호출로 교체
    const account = findMockAccount(email, password);
    setTimeout(() => {
      setIsLoading(false);
      if (!account) {
        setError(
          "등록되지 않은 계정입니다. 아래 안내된 테스트 계정을 사용해주세요."
        );
        return;
      }
      setMockSession(account);
      router.push(account.role === "admin" ? "/admin/dashboard" : "/");
      router.refresh();
    }, 500);
    // ↑↑↑ MOCK AUTH 끝
  };

  const handleGoogleLogin = () => {
    // TODO(Phase 3 Task 009~010): 실제 Google OAuth(signInWithOAuth) 연동

    // ↓↓↓ MOCK AUTH — Supabase 연동 시 이 블록을 실제 signInWithOAuth 호출로 교체
    setMockSession({ email: "aaa@aaa.com", role: "user" });
    router.push("/");
    router.refresh();
    // ↑↑↑ MOCK AUTH 끝
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">로그인</CardTitle>
          <CardDescription>
            이메일과 비밀번호를 입력해 로그인하세요.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* MOCK AUTH — Supabase 연동 시 이 안내 블록 삭제 */}
          <div className="mb-6 rounded-md border border-dashed p-3 text-xs text-muted-foreground">
            <p className="font-medium text-foreground">테스트 계정 안내</p>
            <p>일반 사용자: aaa@aaa.com / aaa 또는 bbb@bbb.com / bbb</p>
            <p>관리자: admin@example.com / admin1234</p>
          </div>
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">비밀번호</Label>
                  <Link
                    href="/auth/forgot-password"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    비밀번호를 잊으셨나요?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button
                type="submit"
                className="min-h-11 w-full"
                disabled={isLoading}
              >
                {isLoading ? "로그인 중..." : "로그인"}
              </Button>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    또는
                  </span>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                className="min-h-11 w-full"
                disabled={isLoading}
                onClick={handleGoogleLogin}
              >
                <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47c-.28 1.5-1.13 2.77-2.4 3.62v3.01h3.89c2.28-2.1 3.56-5.19 3.56-8.82z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.89-3.01c-1.08.72-2.45 1.15-4.04 1.15-3.11 0-5.74-2.1-6.68-4.92H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.32 14.31A7.2 7.2 0 0 1 4.94 12c0-.8.14-1.58.38-2.31V6.6H1.29A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.29 5.4l4.03-3.09z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.6l4.03 3.09C6.26 6.87 8.89 4.77 12 4.77z"
                    fill="#EA4335"
                  />
                </svg>
                Google로 계속하기
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              아직 계정이 없으신가요?{" "}
              <Link
                href="/auth/sign-up"
                className="underline underline-offset-4"
              >
                회원가입
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
