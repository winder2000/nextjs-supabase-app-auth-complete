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
import { setMockSession } from "@/lib/mock-auth/session";

/**
 * 한글 톤 회원가입 폼 (Phase 2 UI 골격 단계)
 * - 테스트 버전이라 입력값 검증(이메일 형식 등) 없이 입력한 그대로 가입 처리한다
 * - 실제 Supabase 인증 호출은 하지 않고 클라이언트 상태만 시뮬레이션한다
 * - 실제 회원가입 연동은 Phase 3 Task 009~010에서 구현 예정
 */
export function SignUpFormKr({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // TODO(Phase 3 Task 009~010): 실제 Supabase signUp 연동
    console.log("[회원가입 시뮬레이션]", { email, password });

    // ↓↓↓ MOCK AUTH — Supabase 연동 시 이 블록을 실제 signUp 호출로 교체
    // 테스트 단계라 계정을 저장하지 않고, 가입 즉시 일반 사용자로 로그인 처리한다.
    setTimeout(() => {
      setIsLoading(false);
      setMockSession({ email, role: "user" });
      router.push("/");
      router.refresh();
    }, 500);
    // ↑↑↑ MOCK AUTH 끝
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">회원가입</CardTitle>
          <CardDescription>
            이메일과 비밀번호를 입력해 계정을 만드세요.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignUp}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">비밀번호</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button
                type="submit"
                className="min-h-11 w-full"
                disabled={isLoading}
              >
                {isLoading ? "가입 중..." : "회원가입"}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              이미 계정이 있으신가요?{" "}
              <Link href="/auth/login" className="underline underline-offset-4">
                로그인
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
