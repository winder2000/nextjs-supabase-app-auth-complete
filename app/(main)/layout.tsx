import { AuthButton } from "@/components/auth-button";
import { EnvVarWarning } from "@/components/env-var-warning";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { createClient } from "@/lib/supabase/server";
import { hasEnvVars } from "@/lib/utils";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";
import { getMockUnreadNotificationCount } from "@/lib/mock/notifications";
import { Bell, Home, Receipt, User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

const BOTTOM_NAV_ITEMS = [
  { href: "/", label: "홈", icon: Home, hasBadge: false },
  { href: "/notifications", label: "알림함", icon: Bell, hasBadge: true },
  {
    href: "/settlements/history",
    label: "정산이력",
    icon: Receipt,
    hasBadge: false,
  },
  { href: "/me", label: "마이페이지", icon: User, hasBadge: false },
] as const;

async function isAuthenticated(): Promise<boolean> {
  // env var가 없으면 인증 자체를 건너뛰는 프로젝트 정책(hasEnvVars)을 따라
  // 이 경우에는 항상 로그인된 것으로 간주해 기존 네비게이션을 그대로 노출한다.
  if (!hasEnvVars) return true;

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return data?.claims !== undefined && data?.claims !== null;
}

/**
 * 비로그인 사용자에게는 하단 네비게이션(홈/알림함/정산이력/마이페이지)을 숨긴다.
 * 인증 체크(쿠키 접근)가 동적 데이터 접근이므로 Suspense 경계 안에서만 렌더링한다.
 */
async function BottomNav() {
  if (!(await isAuthenticated())) {
    return null;
  }

  const unreadCount = getMockUnreadNotificationCount(MOCK_CURRENT_PROFILE_ID);

  return (
    <nav className="fixed bottom-0 left-1/2 w-full max-w-sm -translate-x-1/2 border-t bg-background">
      <div className="flex items-center justify-around">
        {BOTTOM_NAV_ITEMS.map(({ href, label, icon: Icon, hasBadge }) => (
          <Link
            key={href}
            href={href}
            className="relative flex flex-1 flex-col items-center gap-1 py-3 text-xs text-muted-foreground hover:text-foreground"
          >
            <Icon size={20} strokeWidth={2} />
            {hasBadge && unreadCount > 0 && (
              <span className="absolute right-1/3 top-2 size-2 rounded-full bg-destructive" />
            )}
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-sm flex-col bg-background shadow-xl">
      <header className="flex h-14 w-full shrink-0 items-center justify-between gap-2 border-b px-4 text-sm">
        <Link href="/" className="shrink-0 font-semibold">
          모임
        </Link>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          <div className="min-w-0 flex-1">
            {!hasEnvVars ? (
              <EnvVarWarning />
            ) : (
              <Suspense>
                <AuthButton />
              </Suspense>
            )}
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      <main className="flex-1 p-4 pb-24">{children}</main>

      <Suspense fallback={null}>
        <BottomNav />
      </Suspense>
    </div>
  );
}
